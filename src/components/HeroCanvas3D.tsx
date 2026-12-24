import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroCanvas3DProps {
  className?: string;
}

function detectWebGLSupport(): { supported: boolean; isSoftwareGl: boolean } {
  if (typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}

/**
 * Generates a tileable micro-grain volcanic glass bump & roughness texture on an offscreen canvas.
 */
function createVolcanicGlassTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const imgData = ctx.createImageData(size, size);
    const data = imgData.data;
    for (let y = 0; y < size; y += 1) {
      for (let x = 0; x < size; x += 1) {
        const u = (x / size) * Math.PI * 2;
        const v = (y / size) * Math.PI * 2;
        const wave =
          Math.sin(u * 4 + Math.cos(v * 3)) * 0.45 +
          Math.cos(v * 5 - Math.sin(u * 4)) * 0.35 +
          Math.sin((u + v) * 8) * 0.2;
        const val = Math.max(0, Math.min(255, Math.round(128 + wave * 34)));
        const idx = (y * size + x) * 4;
        data[idx] = val;
        data[idx + 1] = val;
        data[idx + 2] = val;
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(imgData, 0, 0);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = Math.max(1, Math.min(maxAnisotropy, 8));
  return tex;
}

/**
 * Smooth 3D harmonic wave displacement mimicking living liquid obsidian / volcanic glass.
 * Pure continuous trig superposition so the surface undulates organically without sharp spikes.
 */
function sampleLiquidWave(nx: number, ny: number, nz: number, time: number): number {
  const t1 = time * 0.48;
  const t2 = time * 0.34;
  const t3 = time * 0.62;

  const w1 = Math.sin(nx * 2.35 + t1) * Math.cos(ny * 2.15 - t2) * Math.sin(nz * 2.05 + t2 * 0.8);
  const w2 = Math.sin((nx * 1.45 - ny * 1.75 + nz * 1.25) * 1.65 - t2 * 1.15);
  const w3 = Math.cos((ny * 2.85 + nz * 2.45) - t3 * 0.7) * Math.sin(nx * 1.9 + t1 * 0.6);

  return w1 * 0.115 + w2 * 0.052 + w3 * 0.036;
}

export const HeroCanvas3D: React.FC<HeroCanvas3DProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const mount = containerRef.current;
    if (!mount) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setFallbackMode(true);
      return;
    }

    const { supported, isSoftwareGl } = detectWebGLSupport();
    if (!supported) {
      setFallbackMode(true);
      return;
    }

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometries.push(geo);
      return geo;
    };
    const trackMat = <T extends THREE.Material>(mat: T): T => {
      materials.push(mat);
      return mat;
    };
    const trackTex = <T extends THREE.Texture>(tex: T): T => {
      textures.push(tex);
      return tex;
    };

    const width = Math.max(mount.clientWidth, 1);
    const height = Math.max(mount.clientHeight, 1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.16;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.setAttribute('data-testid', 'hero-webgl-canvas');
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07080a, 0.042);

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 60);
    camera.position.set(0, 0.08, 8.15);

    // Studio PBR environment reflections via RoomEnvironment + PMREMGenerator
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;
    pmremGenerator.dispose();

    const volcanicTex = trackTex(
      createVolcanicGlassTexture(renderer.capabilities.getMaxAnisotropy()),
    );

    // Sculpted liquid-obsidian orb assembly positioned center-right, clear of top-right editorial copy
    const orbRoot = new THREE.Group();
    orbRoot.position.set(1.38, -0.18, 0);
    scene.add(orbRoot);

    // 1. Primary Sculpted Liquid-Obsidian Sphere (indexed SphereGeometry + analytical smooth normals)
    const baseRadius = 1.62;
    const widthSegs = isSoftwareGl ? 64 : 96;
    const heightSegs = isSoftwareGl ? 48 : 72;
    const orbGeo = trackGeo(new THREE.SphereGeometry(baseRadius, widthSegs, heightSegs));

    const posAttr = orbGeo.attributes.position as THREE.BufferAttribute;
    const normAttr = orbGeo.attributes.normal as THREE.BufferAttribute;
    const vertexCount = posAttr.count;
    const baseDirections = new Float32Array(vertexCount * 3);
    for (let i = 0; i < vertexCount; i += 1) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const len = Math.hypot(vx, vy, vz) || 1;
      baseDirections[i * 3] = vx / len;
      baseDirections[i * 3 + 1] = vy / len;
      baseDirections[i * 3 + 2] = vz / len;
    }

    const obsidianOrbMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0b0d12,
        metalness: 0.78,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        iridescence: 0.35,
        iridescenceIOR: 1.38,
        iridescenceThicknessMinimum: 180,
        iridescenceThicknessMaximum: 420,
        bumpMap: volcanicTex,
        bumpScale: 0.0045,
        reflectivity: 0.96,
      }),
    );

    const orbMesh = new THREE.Mesh(orbGeo, obsidianOrbMat);
    orbMesh.castShadow = !isSoftwareGl;
    orbMesh.receiveShadow = !isSoftwareGl;
    orbRoot.add(orbMesh);

    // 2. Whisper-thin architectural brushed-metal meridian halo & subtle copper/alpine glints
    const meridianMetalMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x222836,
        metalness: 0.92,
        roughness: 0.38,
        transparent: true,
        opacity: 0.55,
      }),
    );

    const copperFilamentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc25e2c,
        emissive: 0xe07a48,
        emissiveIntensity: 1.25,
        metalness: 0.55,
        roughness: 0.24,
        transparent: true,
        opacity: 0.85,
      }),
    );

    const alpineFilamentMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.25,
        metalness: 0.55,
        roughness: 0.24,
        transparent: true,
        opacity: 0.85,
      }),
    );

    const orbitalBandGroup = new THREE.Group();
    orbitalBandGroup.rotation.set(0.54, -0.34, 0.26);

    const primaryMeridian = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.98, 0.0085, 16, 112)),
      meridianMetalMat,
    );
    orbitalBandGroup.add(primaryMeridian);

    const copperArc = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.985, 0.011, 12, 64, Math.PI * 0.34)),
      copperFilamentMat,
    );
    copperArc.rotation.z = Math.PI * 0.82;
    orbitalBandGroup.add(copperArc);

    const alpineArc = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.985, 0.011, 12, 64, Math.PI * 0.32)),
      alpineFilamentMat,
    );
    alpineArc.rotation.z = -Math.PI * 0.24;
    orbitalBandGroup.add(alpineArc);

    orbRoot.add(orbitalBandGroup);

    // Dramatic Low-Angle Studio Lighting Rig (warm molten-copper left rim + cool alpine right rim)
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x1a0e07, 0.32);
    scene.add(hemiLight);

    const overheadKey = new THREE.DirectionalLight(0xf1f5f9, 0.72);
    overheadKey.position.set(0.8, 5.2, 4.4);
    scene.add(overheadKey);

    // Warm molten-copper key/rim light grazing the left silhouette
    const copperKeyRim = new THREE.SpotLight(0xe07a48, 56, 24, Math.PI / 3.2, 0.85, 1.3);
    copperKeyRim.position.set(-4.4, -1.1, 2.2);
    copperKeyRim.target = orbRoot;
    scene.add(copperKeyRim);

    const copperEdgeGlow = new THREE.PointLight(0xc25e2c, 28, 16, 1.45);
    copperEdgeGlow.position.set(-1.9, 1.45, 1.8);
    scene.add(copperEdgeGlow);

    // Cool alpine-blue secondary rim light grazing the right silhouette
    const alpineRim = new THREE.SpotLight(0x38bdf8, 52, 24, Math.PI / 3.2, 0.85, 1.3);
    alpineRim.position.set(6.2, 1.15, 1.6);
    alpineRim.target = orbRoot;
    scene.add(alpineRim);

    const alpineUnderRim = new THREE.PointLight(0x2563eb, 26, 16, 1.45);
    alpineUnderRim.position.set(4.6, -2.0, -1.2);
    scene.add(alpineUnderRim);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Damped pointer drift + drag-to-orbit inspection (zero cursor dots or floating badges)
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let targetDragYaw = 0;
    let targetDragPitch = 0;
    let currentDragYaw = 0;
    let currentDragPitch = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const handlePointerDown = (event: PointerEvent) => {
      const targetEl = event.target as HTMLElement | null;
      if (targetEl?.closest('a, button, input, textarea')) return;
      isDragging = true;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        pointerX = THREE.MathUtils.clamp(nx, -1, 1);
        pointerY = THREE.MathUtils.clamp(ny, -1, 1);
      }

      if (isDragging) {
        const dx = event.clientX - lastPointerX;
        const dy = event.clientY - lastPointerY;
        lastPointerX = event.clientX;
        lastPointerY = event.clientY;
        targetDragYaw = THREE.MathUtils.clamp(targetDragYaw + dx * 0.0048, -0.85, 0.85);
        targetDragPitch = THREE.MathUtils.clamp(targetDragPitch + dy * 0.0038, -0.5, 0.5);
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      disposed = true;
      setFallbackMode(true);
    };

    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      const w = Math.max(mount.clientWidth, 1);
      const h = Math.max(mount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));

      if (w >= 1180) {
        orbRoot.position.set(1.38, -0.18, 0);
        orbRoot.scale.setScalar(1.0);
      } else if (w >= 768) {
        orbRoot.position.set(1.02, -0.18, 0);
        orbRoot.scale.setScalar(0.88);
      } else {
        orbRoot.position.set(0.1, -0.12, 0);
        orbRoot.scale.setScalar(0.76);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    let isVisible = true;
    let disposed = false;
    let rafId = 0;
    let timerId = 0;

    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;
    const lookTarget = new THREE.Vector3(0.48, -0.05, 0);

    /**
     * Smooth liquid-obsidian deformation with analytical surface-gradient normals.
     * Guarantees zero faceted triangles and zero UV seam discontinuity on the sphere.
     */
    const deformOrb = (elapsedSec: number) => {
      const positions = posAttr.array as Float32Array;
      const normals = normAttr.array as Float32Array;
      const eps = 0.015;
      const invTwoEps = 1 / (2 * eps);

      for (let i = 0; i < vertexCount; i += 1) {
        const i3 = i * 3;
        const nx = baseDirections[i3];
        const ny = baseDirections[i3 + 1];
        const nz = baseDirections[i3 + 2];

        const disp = sampleLiquidWave(nx, ny, nz, elapsedSec);
        const radius = baseRadius + disp;
        positions[i3] = nx * radius;
        positions[i3 + 1] = ny * radius;
        positions[i3 + 2] = nz * radius;

        // 3D gradient of wave displacement projected onto the tangent plane for silky smooth normals
        const gx =
          (sampleLiquidWave(nx + eps, ny, nz, elapsedSec) -
            sampleLiquidWave(nx - eps, ny, nz, elapsedSec)) *
          invTwoEps;
        const gy =
          (sampleLiquidWave(nx, ny + eps, nz, elapsedSec) -
            sampleLiquidWave(nx, ny - eps, nz, elapsedSec)) *
          invTwoEps;
        const gz =
          (sampleLiquidWave(nx, ny, nz + eps, elapsedSec) -
            sampleLiquidWave(nx, ny, nz - eps, elapsedSec)) *
          invTwoEps;

        const gDotN = gx * nx + gy * ny + gz * nz;
        const tx = gx - gDotN * nx;
        const ty = gy - gDotN * ny;
        const tz = gz - gDotN * nz;

        const scale = 1 / baseRadius;
        const sx = nx - tx * scale;
        const sy = ny - ty * scale;
        const sz = nz - tz * scale;
        const sLen = Math.hypot(sx, sy, sz) || 1;

        normals[i3] = sx / sLen;
        normals[i3 + 1] = sy / sLen;
        normals[i3 + 2] = sz / sLen;
      }
      posAttr.needsUpdate = true;
      normAttr.needsUpdate = true;
    };

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed || !isVisible) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            timerId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            timerId = window.setTimeout(cb, 85);
          }
        };
        timerId = window.setTimeout(poll, 8);
      } else {
        timerId = window.setTimeout(cb, 95);
      }
    };

    const tick = () => {
      if (disposed || !isVisible) return;

      const nowMs = performance.now();
      const delta = Math.min((nowMs - lastTimeMs) / 1000, 0.08);
      lastTimeMs = nowMs;
      const elapsed = (nowMs - startTimeMs) / 1000;

      // Deform liquid obsidian surface smoothly
      deformOrb(elapsed);

      smoothPointerX = THREE.MathUtils.damp(smoothPointerX, pointerX, 3.0, delta);
      smoothPointerY = THREE.MathUtils.damp(smoothPointerY, pointerY, 3.0, delta);
      currentDragYaw = THREE.MathUtils.damp(currentDragYaw, targetDragYaw, 4.2, delta);
      currentDragPitch = THREE.MathUtils.damp(currentDragPitch, targetDragPitch, 4.2, delta);

      if (!isDragging) {
        targetDragYaw = THREE.MathUtils.damp(targetDragYaw, 0, 0.45, delta);
        targetDragPitch = THREE.MathUtils.damp(targetDragPitch, 0, 0.45, delta);
      }

      // Organic floating poise + subtle rotational inertia
      orbRoot.position.y = -0.18 + Math.sin(elapsed * 0.55) * 0.05;
      orbMesh.rotation.y = elapsed * 0.12 + currentDragYaw + smoothPointerX * 0.22;
      orbMesh.rotation.x = Math.sin(elapsed * 0.28) * 0.09 + currentDragPitch + smoothPointerY * 0.14;

      orbitalBandGroup.rotation.z = 0.26 + elapsed * 0.075;
      orbitalBandGroup.rotation.y = -0.34 + smoothPointerX * 0.16 + currentDragYaw * 0.55;

      // Gentle camera parallax drift
      camera.position.x = smoothPointerX * 0.34;
      camera.position.y = 0.08 - smoothPointerY * 0.24;
      lookTarget.set(mount.clientWidth < 768 ? 0.06 : 0.48, -0.05, 0);
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (disposed || !isVisible) return;
      lastTimeMs = performance.now();
      deformOrb((lastTimeMs - startTimeMs) / 1000);
      if (isSoftwareGl) {
        renderer.render(scene, camera);
        afterDraw(tick);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const nowVisible = entries.some((entry) => entry.isIntersecting);
        if (nowVisible === isVisible) return;
        isVisible = nowVisible;
        if (isVisible) {
          startLoop();
        } else {
          window.cancelAnimationFrame(rafId);
          window.clearTimeout(timerId);
        }
      },
      { threshold: 0.02 },
    );
    observer.observe(mount);

    startLoop();

    return () => {
      disposed = true;
      isVisible = false;
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);

      geometries.forEach((geo) => geo.dispose());
      materials.forEach((mat) => mat.dispose());
      textures.forEach((tex) => tex.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Subtle deep-shadow radial gravity halo anchoring the liquid-obsidian orb */}
      <div
        className="pointer-events-none absolute right-[-4%] top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full opacity-95 sm:right-[4%] lg:right-[7%] lg:h-[640px] lg:w-[640px]"
        style={{
          background:
            'radial-gradient(circle at 42% 48%, rgba(194, 94, 44, 0.17) 0%, rgba(11, 13, 18, 0.72) 44%, transparent 72%), radial-gradient(circle at 64% 46%, rgba(56, 189, 248, 0.14) 0%, transparent 56%)',
        }}
      />

      {fallbackMode ? (
        /* Vela Moreau-style crisp static CSS radial-lit obsidian orb fallback */
        <div
          data-testid="hero-orb-fallback"
          className="obsidian-orb-fallback absolute right-[8%] top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-white/10 sm:right-[10%] sm:h-[380px] sm:w-[380px] lg:right-[13%] lg:h-[430px] lg:w-[430px]"
        />
      ) : (
        <div ref={containerRef} className="absolute inset-0" />
      )}
    </div>
  );
};
