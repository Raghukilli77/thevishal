import { useEffect, useRef } from 'react';
import * as THREE from 'three/webgpu';
import { fract, mix, sin, texture, time, uv, vec3 } from 'three/tsl';

const HUD_SPECS = [
  { title: 'VISHAL // UNIT-01', jp: 'オンライン', border: '#00f0ff', hazard: true, bars: true },
  { title: 'SYS.ONLINE', jp: 'システム', border: '#a855f7', hazard: false, barcode: true },
  { title: 'USER POINT: 98.4', jp: 'ユーザー', border: '#ff2a5f', hazard: true, bars: true },
  { title: 'VIRTUAL CITY', jp: '接続中', border: '#3b82f6', hazard: false, bars: true },
  { title: 'ACCESS GRANTED', jp: 'ミッション', border: '#00f0ff', hazard: true, barcode: true },
  { title: 'SEO // SEMRUSH', jp: '検索分析', border: '#a855f7', hazard: false, bars: true },
  { title: 'GROWTH ENGINE', jp: '戦略', border: '#ff2a5f', hazard: true, barcode: true },
  { title: 'MARKET INTEL', jp: 'データ', border: '#00f0ff', hazard: false, bars: true },
];

function createHudTexture(spec) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');

  // Deep translucent glass fill
  ctx.fillStyle = '#050814';
  ctx.fillRect(0, 0, 512, 320);

  // Subtle grid lines
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 320);
    ctx.stroke();
  }
  for (let y = 0; y < 320; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Outer neon border
  ctx.strokeStyle = spec.border;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 304);

  // Header bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fillRect(16, 16, 480, 44);

  ctx.fillStyle = spec.border;
  ctx.font = 'bold 22px monospace';
  ctx.fillText(spec.title, 28, 45);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(spec.jp, 360, 45);

  // Hazard stripe block
  if (spec.hazard) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(28, 76, 140, 14);
    ctx.clip();
    for (let i = -20; i < 180; i += 16) {
      ctx.fillStyle = i % 32 === 0 ? '#facc15' : '#0f172a';
      ctx.beginPath();
      ctx.moveTo(28 + i, 76);
      ctx.lineTo(44 + i, 76);
      ctx.lineTo(34 + i, 90);
      ctx.lineTo(18 + i, 90);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Data bars
  if (spec.bars) {
    const heights = [62, 118, 84, 136, 94, 128, 70, 108];
    heights.forEach((h, i) => {
      ctx.fillStyle = i % 2 === 0 ? spec.border : 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(28 + i * 56, 268 - h, 38, h);
    });
  }

  // Barcode + telemetry lines
  if (spec.barcode) {
    for (let i = 0; i < 42; i++) {
      ctx.fillStyle = i % 3 === 0 ? spec.border : 'rgba(226, 232, 240, 0.72)';
      const w = i % 4 === 0 ? 6 : 3;
      ctx.fillRect(28 + i * 10, 224, w, 46);
    }
    ctx.fillStyle = 'rgba(226, 232, 240, 0.65)';
    ctx.font = '16px monospace';
    ctx.fillText('NODE // TOKYO-VIRTUAL-NET', 28, 136);
    ctx.fillText('SYNC: 99.8%   LATENCY: 4ms', 28, 166);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function VirtualCityCanvas({
  pointerRef,
  scrollDepthRef,
  isMobile = false,
  reducedMotion = false,
  paused = false,
}) {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let disposed = false;
    let rafId = 0;
    let renderer = null;
    const texturesToDispose = [];
    const geometriesToDispose = [];
    const materialsToDispose = [];

    async function initScene() {
      try {
        renderer = new THREE.WebGPURenderer({
          canvas,
          antialias: !isMobile,
          alpha: false,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        await renderer.init();
        if (disposed) {
          renderer.dispose();
          return;
        }
      } catch (err) {
        console.warn('3D renderer initialization skipped:', err);
        return;
      }

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x03030c);
      scene.fog = new THREE.FogExp2(0x040312, 0.036);

      const camera = new THREE.PerspectiveCamera(
        58,
        window.innerWidth / window.innerHeight,
        0.1,
        140
      );
      camera.position.set(0, 0.4, 11);

      // Ambient & neon point lights
      const ambient = new THREE.AmbientLight(0x1e1b4b, 1.4);
      scene.add(ambient);

      const cyanLight = new THREE.PointLight(0x00f0ff, 26, 55);
      cyanLight.position.set(-7, 4, 4);
      scene.add(cyanLight);

      const redLight = new THREE.PointLight(0xff2a5f, 30, 55);
      redLight.position.set(6, -3, 2);
      scene.add(redLight);

      const purpleLight = new THREE.PointLight(0xa855f7, 24, 65);
      purpleLight.position.set(0, 6, -24);
      scene.add(purpleLight);

      // Pre-generate procedural HUD textures + TSL scanline material
      const hudMaterials = HUD_SPECS.map((spec, idx) => {
        const tex = createHudTexture(spec);
        texturesToDispose.push(tex);

        const mat = new THREE.MeshBasicNodeMaterial({
          transparent: true,
          opacity: 0.92,
          side: THREE.DoubleSide,
        });

        // TSL node graph: sample texture + animated scanlines + subtle neon pulse
        const texColor = texture(tex, uv());
        const scan = sin(uv().y.mul(180).add(time.mul(3.2))).mul(0.06).add(0.94);
        const pulse = sin(time.mul(1.8).add(idx * 0.9)).mul(0.08).add(0.96);
        mat.colorNode = texColor.rgb.mul(scan).mul(pulse);
        mat.opacityNode = texColor.a.mul(0.9);

        materialsToDispose.push(mat);
        return mat;
      });

      const panelGeo = new THREE.PlaneGeometry(4.4, 2.75);
      geometriesToDispose.push(panelGeo);

      const panelCount = isMobile ? 16 : 36;
      const floatingPanels = [];

      for (let i = 0; i < panelCount; i++) {
        const mat = hudMaterials[i % hudMaterials.length];
        const mesh = new THREE.Mesh(panelGeo, mat);

        const side = i % 2 === 0 ? -1 : 1;
        const lane = Math.floor(i / 2);
        const x = side * (3.6 + ((i * 1.7) % 5.8));
        const y = ((i * 2.9) % 10) - 5;
        const z = 4 - lane * (isMobile ? 4.2 : 3.6);
        const scale = 0.72 + ((i * 0.23) % 0.65);

        mesh.position.set(x, y, z);
        mesh.scale.setScalar(scale);
        mesh.rotation.y = -side * (0.22 + ((i * 0.07) % 0.25));
        mesh.rotation.x = (((i % 5) - 2) * 0.04);

        scene.add(mesh);
        floatingPanels.push({
          mesh,
          baseY: y,
          phase: i * 0.65,
        });
      }

      // Glowing red robot-mascot beacons along the corridor
      const beaconGeo = new THREE.OctahedronGeometry(0.42, 0);
      geometriesToDispose.push(beaconGeo);

      const beaconMat = new THREE.MeshBasicNodeMaterial({
        transparent: true,
        opacity: 0.95,
      });
      const redPulse = sin(time.mul(3.0)).mul(0.25).add(0.85);
      beaconMat.colorNode = mix(vec3(1.0, 0.16, 0.37), vec3(1.0, 0.45, 0.55), fract(redPulse));
      materialsToDispose.push(beaconMat);

      const beaconCount = isMobile ? 6 : 12;
      const beacons = [];
      for (let i = 0; i < beaconCount; i++) {
        const b = new THREE.Mesh(beaconGeo, beaconMat);
        const side = i % 2 === 0 ? -1 : 1;
        b.position.set(side * (2.6 + (i % 3)), ((i * 1.9) % 6) - 3, 2 - i * 5.2);
        scene.add(b);
        beacons.push(b);
      }

      // Foggy neon particle field
      const particleCount = isMobile ? 90 : 220;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 28;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
        positions[i * 3 + 2] = 8 - Math.random() * 76;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometriesToDispose.push(pGeo);

      const pMat = new THREE.PointsMaterial({
        color: 0x00f0ff,
        size: 0.09,
        transparent: true,
        opacity: 0.7,
      });
      materialsToDispose.push(pMat);

      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      const handleResize = () => {
        if (!renderer || disposed) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight, false);
      };
      window.addEventListener('resize', handleResize);

      let elapsed = 0;
      let lastTime = performance.now();

      const animate = (now) => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);

        if (pausedRef.current) {
          lastTime = now;
          return;
        }

        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;
        if (!reducedMotion) {
          elapsed += dt;
        }

        const targetScroll = scrollDepthRef?.current || 0;
        const px = pointerRef?.current?.x || 0;
        const py = pointerRef?.current?.y || 0;

        // Fly-through camera along Z with cursor parallax
        const targetZ = 11 - targetScroll * 50;
        const targetX = reducedMotion ? 0 : px * 2.4;
        const targetY = reducedMotion ? 0.4 : 0.4 - py * 1.6;

        camera.position.z += (targetZ - camera.position.z) * 0.08;
        camera.position.x += (targetX - camera.position.x) * 0.08;
        camera.position.y += (targetY - camera.position.y) * 0.08;
        camera.lookAt(camera.position.x * 0.35, camera.position.y * 0.35, camera.position.z - 18);

        if (!reducedMotion) {
          for (const item of floatingPanels) {
            item.mesh.position.y = item.baseY + Math.sin(elapsed * 0.9 + item.phase) * 0.18;
          }
          for (const b of beacons) {
            b.rotation.y = elapsed * 1.4;
            b.rotation.x = elapsed * 0.7;
          }
          particles.rotation.z = elapsed * 0.025;
        }

        renderer.render(scene, camera);
      };

      // Render one static frame even if reducedMotion is enabled
      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }

      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    let cleanupResize = null;
    initScene().then((cleanup) => {
      cleanupResize = cleanup;
    });

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (typeof cleanupResize === 'function') cleanupResize();
      texturesToDispose.forEach((t) => t.dispose());
      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      if (renderer) renderer.dispose();
    };
  }, [isMobile, reducedMotion, pointerRef, scrollDepthRef]);

  return (
    <div className="virtual-city" aria-hidden="true">
      <canvas ref={canvasRef} className="virtual-city__canvas" />
      <div className="vc-scanlines" />
      <div className="vc-vignette" />
    </div>
  );
}
