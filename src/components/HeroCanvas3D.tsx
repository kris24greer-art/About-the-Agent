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

function createBrushedMetalTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#6c727e';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 1) {
      const shade = 92 + Math.floor((Math.sin(y * 0.7) * 0.5 + 0.5) * 44) + ((y * 17) % 19);
      ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade + 4})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.anisotropy = Math.max(1, Math.min(maxAnisotropy, 8));
  return tex;
}

function createSoftParticleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(255,255,255,0.55)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBeveledMonolithGeometry(
  width: number,
  height: number,
  depth: number,
): THREE.ExtrudeGeometry {
  const w = width / 2;
  const h = height / 2;
  const chamfer = Math.min(width, height) * 0.14;

  const shape = new THREE.Shape();
  shape.moveTo(-w + chamfer, -h);
  shape.lineTo(w - chamfer, -h);
  shape.lineTo(w, -h + chamfer);
  shape.lineTo(w, h - chamfer);
  shape.lineTo(w - chamfer, h);
  shape.lineTo(-w + chamfer, h);
  shape.lineTo(-w, h - chamfer);
  shape.lineTo(-w, -h + chamfer);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 4,
    curveSegments: 8,
  });
  geo.center();
  return geo;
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

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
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
    scene.fog = new THREE.FogExp2(0x0a0d12, 0.055);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(0.35, 0.25, 9.4);

    // Procedural dark studio reflections via PMREMGenerator + RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.045);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.65;
    pmremGenerator.dispose();

    // Procedural brushed-metal & soft dust textures
    const brushedTex = trackTex(createBrushedMetalTexture(renderer.capabilities.getMaxAnisotropy()));
    const particleTex = trackTex(createSoftParticleTexture());

    // Materials with deliberate roughness/metalness contrast
    const obsidianGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0b0f17,
        metalness: 0.15,
        roughness: 0.09,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        ior: 1.56,
        reflectivity: 0.95,
        transmission: isSoftwareGl ? 0 : 0.58,
        thickness: 1.4,
        attenuationColor: new THREE.Color(0x162033),
        attenuationDistance: 2.2,
        transparent: true,
        opacity: isSoftwareGl ? 0.86 : 0.96,
      }),
    );

    const brushedSteelMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x1e2532,
        metalness: 0.92,
        roughness: 0.24,
        roughnessMap: brushedTex,
        bumpMap: brushedTex,
        bumpScale: 0.015,
        clearcoat: 0.35,
        clearcoatRoughness: 0.22,
      }),
    );

    const darkTitaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x111621,
        metalness: 0.82,
        roughness: 0.42,
        roughnessMap: brushedTex,
      }),
    );

    const copperRimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc25e2c,
        emissive: 0xe07a48,
        emissiveIntensity: 1.55,
        metalness: 0.65,
        roughness: 0.2,
      }),
    );

    const alpineRimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.65,
        metalness: 0.65,
        roughness: 0.2,
      }),
    );

    // Master sculpture group positioned cleanly to the right of hero typography
    const sculptureRoot = new THREE.Group();
    sculptureRoot.position.set(2.85, -0.1, 0);
    scene.add(sculptureRoot);

    // 1. Left Sculpted Obsidian Monolith Assembly (Molten Copper Rim Side — 4 distinct parts)
    const copperMonolithGroup = new THREE.Group();
    copperMonolithGroup.position.set(-1.55, -0.18, -0.45);
    copperMonolithGroup.rotation.set(0.06, 0.38, 0.04);

    const copperSlab = new THREE.Mesh(
      trackGeo(createBeveledMonolithGeometry(1.05, 3.35, 0.42)),
      obsidianGlassMat,
    );
    copperSlab.castShadow = !isSoftwareGl;
    copperSlab.receiveShadow = !isSoftwareGl;
    copperMonolithGroup.add(copperSlab);

    const copperCoreSeam = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.065, 2.75, 0.08)),
      copperRimMat,
    );
    copperCoreSeam.position.set(-0.49, 0, 0.16);
    copperMonolithGroup.add(copperCoreSeam);

    const copperBaseCap = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.18, 0.14, 0.56)),
      darkTitaniumMat,
    );
    copperBaseCap.position.set(0, -1.72, 0);
    copperMonolithGroup.add(copperBaseCap);

    const copperCrownTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.92, 0.07, 0.46)),
      brushedSteelMat,
    );
    copperCrownTrim.position.set(0, 1.71, 0);
    copperMonolithGroup.add(copperCrownTrim);

    sculptureRoot.add(copperMonolithGroup);

    // 2. Right Sculpted Obsidian Monolith Assembly (Alpine Blue Rim Side — 4 distinct parts)
    const alpineMonolithGroup = new THREE.Group();
    alpineMonolithGroup.position.set(1.52, 0.16, -0.35);
    alpineMonolithGroup.rotation.set(-0.05, -0.42, -0.03);

    const alpineSlab = new THREE.Mesh(
      trackGeo(createBeveledMonolithGeometry(1.1, 3.75, 0.44)),
      obsidianGlassMat,
    );
    alpineSlab.castShadow = !isSoftwareGl;
    alpineSlab.receiveShadow = !isSoftwareGl;
    alpineMonolithGroup.add(alpineSlab);

    const alpineCoreSeam = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.065, 3.15, 0.08)),
      alpineRimMat,
    );
    alpineCoreSeam.position.set(0.51, 0, 0.17);
    alpineMonolithGroup.add(alpineCoreSeam);

    const alpineBaseCap = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.24, 0.14, 0.58)),
      darkTitaniumMat,
    );
    alpineBaseCap.position.set(0, -1.92, 0);
    alpineMonolithGroup.add(alpineBaseCap);

    const alpineCrownTrim = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.96, 0.07, 0.48)),
      brushedSteelMat,
    );
    alpineCrownTrim.position.set(0, 1.91, 0);
    alpineMonolithGroup.add(alpineCrownTrim);

    sculptureRoot.add(alpineMonolithGroup);

    // 3. Center Beveled Brushed-Metal Architectural Rings & Obsidian Core (5 distinct parts)
    const ringAssembly = new THREE.Group();
    ringAssembly.position.set(0, 0.06, 0.48);

    const outerRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.62, 0.095, 24, 72)),
      brushedSteelMat,
    );
    outerRing.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    outerRing.castShadow = !isSoftwareGl;
    ringAssembly.add(outerRing);

    const innerRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.16, 0.06, 20, 64)),
      darkTitaniumMat,
    );
    innerRing.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, 0.3);
    ringAssembly.add(innerRing);

    const copperArcRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.63, 0.018, 12, 64, Math.PI * 0.85)),
      copperRimMat,
    );
    copperArcRing.rotation.set(Math.PI * 0.36, Math.PI * 0.14, Math.PI * 0.6);
    ringAssembly.add(copperArcRing);

    const alpineArcRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.18, 0.018, 12, 64, Math.PI * 0.85)),
      alpineRimMat,
    );
    alpineArcRing.rotation.set(-Math.PI * 0.28, -Math.PI * 0.22, -Math.PI * 0.35);
    ringAssembly.add(alpineArcRing);

    const centerFacetCore = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.46, 0)),
      obsidianGlassMat,
    );
    ringAssembly.add(centerFacetCore);

    sculptureRoot.add(ringAssembly);

    // 4. Subtle Volumetric Depth-of-Field Dust Particles
    const particleCount = 150;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const copperTint = new THREE.Color(0xfdba74);
    const alpineTint = new THREE.Color(0x7dd3fc);
    const neutralTint = new THREE.Color(0xd4d4d8);

    for (let i = 0; i < particleCount; i += 1) {
      const spreadX = (Math.random() - 0.36) * 14;
      const spreadY = (Math.random() - 0.5) * 7.5;
      const spreadZ = (Math.random() - 0.5) * 8.5 - 0.6;
      particlePositions[i * 3] = spreadX;
      particlePositions[i * 3 + 1] = spreadY;
      particlePositions[i * 3 + 2] = spreadZ;

      const tint =
        spreadX < 0.8 ? copperTint : spreadX > 2.4 ? alpineTint : neutralTint;
      particleColors[i * 3] = tint.r;
      particleColors[i * 3 + 1] = tint.g;
      particleColors[i * 3 + 2] = tint.b;
    }

    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = trackMat(
      new THREE.PointsMaterial({
        size: 0.14,
        map: particleTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      }),
    );

    const dustPoints = new THREE.Points(particleGeo, particleMat);
    scene.add(dustPoints);

    // High-contrast studio lighting rig: warm copper left rim + cool alpine blue right rim
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x1e130c, 0.52);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.25);
    keyLight.position.set(2.5, 6.2, 5.5);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      const d = 5.5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // Left warm molten-copper rim lights
    const copperRimLight = new THREE.PointLight(0xc25e2c, 26, 18, 1.5);
    copperRimLight.position.set(-2.2, 1.3, 3.2);
    scene.add(copperRimLight);

    const copperBackLight = new THREE.SpotLight(0xfdba74, 26, 20, Math.PI / 3.5, 0.72, 1.4);
    copperBackLight.position.set(-3.6, -1.6, -2.5);
    copperBackLight.target = copperMonolithGroup;
    scene.add(copperBackLight);

    // Right cool alpine-blue rim lights
    const alpineRimLight = new THREE.PointLight(0x38bdf8, 26, 18, 1.5);
    alpineRimLight.position.set(6.4, 1.6, 3.1);
    scene.add(alpineRimLight);

    const alpineBackLight = new THREE.SpotLight(0x2563eb, 28, 20, Math.PI / 3.5, 0.72, 1.4);
    alpineBackLight.position.set(6.6, -1.4, -2.4);
    alpineBackLight.target = alpineMonolithGroup;
    scene.add(alpineBackLight);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Damped parallax + drag-to-orbit state (zero cursor gimmick overlays)
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let targetOrbitYaw = 0;
    let targetOrbitPitch = 0;
    let currentOrbitYaw = 0;
    let currentOrbitPitch = 0;
    let parallaxX = 0;
    let parallaxY = 0;
    let smoothParallaxX = 0;
    let smoothParallaxY = 0;

    const handlePointerDown = (event: PointerEvent) => {
      // Only start drag-to-orbit when clicking on empty hero canvas space (not links/buttons)
      const targetEl = event.target as HTMLElement | null;
      if (targetEl?.closest('a, button, input, textarea')) return;
      isDragging = true;
      lastPointerX = event.clientX;
      lastPointerY = event.clientY;
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
        parallaxX = THREE.MathUtils.clamp(normX, -1, 1);
        parallaxY = THREE.MathUtils.clamp(normY, -1, 1);
      }

      if (isDragging) {
        const dx = event.clientX - lastPointerX;
        const dy = event.clientY - lastPointerY;
        lastPointerX = event.clientX;
        lastPointerY = event.clientY;
        targetOrbitYaw = THREE.MathUtils.clamp(targetOrbitYaw + dx * 0.0045, -0.65, 0.65);
        targetOrbitPitch = THREE.MathUtils.clamp(targetOrbitPitch + dy * 0.0032, -0.35, 0.35);
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);

    // Responsive layout adjustment so mobile centers the sculpture cleanly
    const handleResize = () => {
      const w = Math.max(mount.clientWidth, 1);
      const h = Math.max(mount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      sculptureRoot.position.x = w >= 1024 ? 2.85 : w >= 768 ? 2.15 : 0.45;
      sculptureRoot.scale.setScalar(w < 768 ? 0.78 : 1);
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    // Pause animation loop cleanly when hero scrolls offscreen
    let isVisible = true;
    let disposed = false;
    let rafId = 0;
    let timerId = 0;

    const startTimeMs = performance.now();
    let lastTimeMs = startTimeMs;
    const lookTarget = new THREE.Vector3(1.15, 0, 0);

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

      smoothParallaxX = THREE.MathUtils.damp(smoothParallaxX, parallaxX, 3.2, delta);
      smoothParallaxY = THREE.MathUtils.damp(smoothParallaxY, parallaxY, 3.2, delta);
      currentOrbitYaw = THREE.MathUtils.damp(currentOrbitYaw, targetOrbitYaw, 4.5, delta);
      currentOrbitPitch = THREE.MathUtils.damp(currentOrbitPitch, targetOrbitPitch, 4.5, delta);

      // Gentle return toward center when not dragging
      if (!isDragging) {
        targetOrbitYaw = THREE.MathUtils.damp(targetOrbitYaw, 0, 0.35, delta);
        targetOrbitPitch = THREE.MathUtils.damp(targetOrbitPitch, 0, 0.35, delta);
      }

      // Organic floating motion + ring counter-rotation
      copperMonolithGroup.position.y = -0.18 + Math.sin(elapsed * 0.65) * 0.09;
      alpineMonolithGroup.position.y = 0.16 + Math.cos(elapsed * 0.58 + 0.8) * 0.09;
      outerRing.rotation.z = elapsed * 0.14;
      innerRing.rotation.z = -elapsed * 0.19;
      centerFacetCore.rotation.y = elapsed * 0.24;
      centerFacetCore.rotation.x = Math.sin(elapsed * 0.4) * 0.22;
      dustPoints.rotation.y = elapsed * 0.025;

      // Apply damped parallax + drag-to-orbit onto sculpture and camera
      sculptureRoot.rotation.y = currentOrbitYaw + smoothParallaxX * 0.14;
      sculptureRoot.rotation.x = currentOrbitPitch + smoothParallaxY * 0.08;

      camera.position.x = 0.35 + smoothParallaxX * 0.42;
      camera.position.y = 0.25 - smoothParallaxY * 0.28;
      lookTarget.set(mount.clientWidth < 768 ? 0.25 : 1.15, 0, 0);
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

  if (fallbackMode) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};
