import { useEffect, useRef } from 'react';
import * as THREE from 'three/webgpu';
import { sin, texture, time, uv } from 'three/tsl';
import { PORTFOLIO_DATA } from '../../data/portfolio';

function buildDistricts() {
  const { owner, summary, education, skills, projects, experience, certifications, competencies, languages, resume } =
    PORTFOLIO_DATA;

  return [
    {
      id: 'hero',
      title: 'VISHAL BONDU',
      subtitle: 'DIGITAL MARKETING  •  SEO  •  STRATEGY',
      lines: [
        owner.tagline,
        'Scroll, swipe, or press W / S / Space to fly through all districts.',
        'Click any neon billboard to inspect its full dossier.',
      ],
      accent: '#FF1744',
      jp: 'ゲート 01',
      pos: [0, 2.2, -4],
      rotY: 0,
      modal: {
        heading: `${owner.name} — Profile Gate`,
        subtitle: owner.roleShort,
        accent: '#FF1744',
        body: [summary.text, `Focus Areas: ${summary.interests.join(' • ')}`],
      },
    },
    {
      id: 'about',
      title: 'PROFILE',
      subtitle: 'ABOUT  •  CORE COMPETENCIES',
      lines: [summary.text, `Languages: ${languages.map((l) => `${l.name} (${l.level})`).join(' | ')}`],
      accent: '#2DF3FF',
      jp: 'プロフィール',
      pos: [-3.9, 2.0, -22],
      rotY: 0.24,
      modal: {
        heading: 'Character Profile (About)',
        subtitle: summary.headline,
        accent: '#2DF3FF',
        body: [
          summary.text,
          `Core Competencies: ${competencies.join(', ')}`,
          `Languages: ${languages.map((l) => `${l.name} (${l.level})`).join(', ')}`,
        ],
      },
    },
    {
      id: 'education',
      title: 'TRAINING',
      subtitle: 'EDUCATION  •  2020 – 2027',
      lines: education.map((e) => `${e.institution} (${e.period}) — ${e.degree}`),
      accent: '#8A3CFF',
      jp: '教育ログ',
      pos: [3.9, 2.0, -40],
      rotY: -0.24,
      modal: {
        heading: 'Training Log (Education)',
        subtitle: 'Academic Foundation',
        accent: '#8A3CFF',
        body: education.map((e) => `${e.institution} (${e.period}): ${e.degree} — ${e.notes}`),
      },
    },
    {
      id: 'skills',
      title: 'ABILITY MATRIX',
      subtitle: 'MARKETING  •  STRATEGY  •  TOOLS',
      lines: skills.map((s) => `${s.category}: ${s.items.join(', ')}`),
      accent: '#FF2BD6',
      jp: 'スキル',
      pos: [-3.9, 2.0, -58],
      rotY: 0.24,
      modal: {
        heading: 'Ability Matrix (Skills)',
        subtitle: 'Grouped Capabilities',
        accent: '#FF2BD6',
        body: skills.map((s) => `${s.category}: ${s.items.join(', ')}`),
      },
    },
    {
      id: 'projects',
      title: 'MISSIONS',
      subtitle: 'PROJECTS & CASE STUDIES',
      lines: projects.map((p) => `${p.title} — ${p.subtitle}`),
      accent: '#FF1744',
      jp: 'ミッション',
      pos: [3.9, 2.0, -76],
      rotY: -0.24,
      modal: {
        heading: 'Missions (Projects & Case Studies)',
        subtitle: 'Applied Marketing & Research',
        accent: '#FF1744',
        body: projects.flatMap((p) => [
          `${p.title} (${p.role})`,
          `Problem: ${p.problem}`,
          `Approach: ${p.approach}`,
          `Contribution: ${p.contribution}`,
          `Learning: ${p.learning}`,
        ]),
      },
    },
    {
      id: 'experience',
      title: 'FIELD OPS',
      subtitle: 'GYMPILOT  •  CSC INDIA INTERNSHIP',
      lines: experience.map((ex) => `${ex.role} — ${ex.organization} (${ex.period})`),
      accent: '#2DF3FF',
      jp: '経験ログ',
      pos: [-3.9, 2.0, -94],
      rotY: 0.24,
      modal: {
        heading: 'Field Operations (Experience)',
        subtitle: 'Internship & Practical Business Project',
        accent: '#2DF3FF',
        body: experience.flatMap((ex) => [
          `${ex.role} — ${ex.organization} (${ex.period})`,
          ...ex.bullets,
        ]),
      },
    },
    {
      id: 'certifications',
      title: 'BADGES',
      subtitle: 'CERTIFICATIONS & ACTIVITIES',
      lines: certifications.map((c) => `${c.title} (${c.issuer})`),
      accent: '#FFD400',
      jp: '認定バッジ',
      pos: [3.8, 2.0, -112],
      rotY: -0.22,
      modal: {
        heading: 'Unlocked Badges (Certifications & Activities)',
        subtitle: 'Verified Credentials & Community Service',
        accent: '#FFD400',
        body: certifications.map((c) =>
          c.detail ? `${c.title} (${c.issuer}) — ${c.detail}` : `${c.title} (${c.issuer})`
        ),
      },
    },
    {
      id: 'contact',
      title: 'COMMS TOWER',
      subtitle: 'CONTACT & DOSSIER GATE',
      lines: [
        `Email: ${owner.email}`,
        `Phone: +91 ${owner.phone}`,
        'Click to open direct contact & resume download.',
      ],
      accent: '#2DF3FF',
      jp: '通信タワー',
      pos: [0, 2.0, -138],
      rotY: 0,
      modal: {
        heading: 'Comms Tower (Contact & Dossier)',
        subtitle: 'Direct Channels',
        accent: '#2DF3FF',
        isContact: true,
        body: [
          `Email: ${owner.email}`,
          `Phone: +91 ${owner.phone}`,
          resume.note,
        ],
      },
    },
  ];
}

function makeBillboardTexture(title, subtitle, lines, accent = '#2DF3FF', jp = 'オンライン') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 560;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 1024, 560);
  grad.addColorStop(0, '#090c1c');
  grad.addColorStop(1, '#04050c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 560);

  // Halftone dot grid
  ctx.fillStyle = 'rgba(255,255,255,0.035)';
  for (let x = 24; x < 1024; x += 36) {
    for (let y = 24; y < 560; y += 36) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  // Outer frame + neon glow bar
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, 1004, 540);

  ctx.fillStyle = accent;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 18;
  ctx.fillRect(10, 10, 1004, 6);
  ctx.shadowBlur = 0;

  // Hazard yellow accent block
  ctx.fillStyle = '#FFD400';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(920 + i * 20, 548);
    ctx.lineTo(932 + i * 20, 548);
    ctx.lineTo(942 + i * 20, 532);
    ctx.lineTo(930 + i * 20, 532);
    ctx.closePath();
    ctx.fill();
  }

  // Corner brackets
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  [
    [10, 10, 1, 1],
    [1014, 10, -1, 1],
    [10, 550, 1, -1],
    [1014, 550, -1, -1],
  ].forEach(([x, y, dx, dy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y + dy * 30);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * 30, y);
    ctx.stroke();
  });

  // Katakana pill
  ctx.fillStyle = 'rgba(255, 23, 68, 0.18)';
  ctx.fillRect(790, 32, 194, 34);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(790, 32, 194, 34);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(jp, 887, 55);
  ctx.textAlign = 'left';

  // Headline
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 16;
  ctx.font = "900 50px 'Inter', 'Helvetica Neue', sans-serif";
  ctx.fillText(title, 44, 118);
  ctx.shadowBlur = 0;

  ctx.fillStyle = accent;
  ctx.font = '700 20px monospace';
  ctx.fillText(subtitle, 44, 158);

  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(44, 184);
  ctx.lineTo(980, 184);
  ctx.stroke();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = "22px 'Inter', 'Helvetica Neue', sans-serif";
  let y = 232;
  lines.slice(0, 4).forEach((ln) => {
    const words = ln.split(' ');
    let cur = '';
    words.forEach((w) => {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width > 920) {
        if (y < 475) ctx.fillText(cur, 44, y);
        cur = w;
        y += 30;
      } else {
        cur = test;
      }
    });
    if (cur && y < 475) {
      ctx.fillText(cur, 44, y);
      y += 38;
    }
  });

  ctx.fillStyle = 'rgba(148,163,184,0.85)';
  ctx.font = '600 14px monospace';
  ctx.fillText('SYSTEM ONLINE  •  CLICK BILLBOARD TO EXPAND DOSSIER', 44, 514);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function VirtualCityCanvas({
  targetProgressRef,
  joystickRef,
  goPressedRef,
  onProgressChange,
  onSelectDistrict,
  onHoverDistrict,
  onTelemetry,
  onBackendReady,
  reducedMotion = false,
  paused = false,
}) {
  const mountRef = useRef(null);
  const progressRef = useRef(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;
    let renderer = null;
    const textures = [];
    const geometries = [];
    const materials = [];

    const isMobile = window.innerWidth < 768;

    async function init() {
      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#05060F');
      scene.fog = new THREE.FogExp2('#05060F', 0.0085);

      const camera = new THREE.PerspectiveCamera(
        isMobile ? 76 : 64,
        container.clientWidth / container.clientHeight,
        0.1,
        280
      );

      try {
        renderer = new THREE.WebGPURenderer({
          antialias: !isMobile,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.75));
        renderer.setSize(container.clientWidth, container.clientHeight);
        await renderer.init();
        if (disposed) {
          renderer.dispose();
          return;
        }
        container.appendChild(renderer.domElement);
        renderer.domElement.className = 'virtual-city__canvas';

        const backendName = renderer.backend?.isWebGPUBackend ? 'WEBGPU' : 'WEBGL2';
        onBackendReady?.(backendName);
      } catch (err) {
        console.warn('WebGPU/WebGL2 renderer failed:', err);
        return;
      }

      // Lighting clusters
      scene.add(new THREE.AmbientLight('#1e2348', 1.35));
      const lights = [
        ['#2DF3FF', 42, 55, [-8, 7, -14]],
        ['#FF2BD6', 38, 55, [9, 6, -42]],
        ['#FF1744', 36, 48, [0, 3.5, -5]],
        ['#8A3CFF', 38, 60, [-7, 6, -88]],
        ['#2F5BFF', 34, 60, [8, 5, -122]],
      ];
      lights.forEach(([color, intensity, dist, pos]) => {
        const l = new THREE.PointLight(color, intensity, dist);
        l.position.set(pos[0], pos[1], pos[2]);
        scene.add(l);
      });

      // Reflective dark street + grid
      const floorGeo = new THREE.PlaneGeometry(180, 260);
      const floorMat = new THREE.MeshStandardMaterial({
        color: '#05060F',
        roughness: 0.16,
        metalness: 0.9,
      });
      geometries.push(floorGeo);
      materials.push(floorMat);

      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -3.5, -80);
      scene.add(floor);

      const grid = new THREE.GridHelper(200, 64, '#2DF3FF', '#121633');
      grid.position.set(0, -3.48, -80);
      grid.material.opacity = 0.14;
      grid.material.transparent = true;
      scene.add(grid);

      // Architectural tower silhouettes + neon light strips
      const towerMat = new THREE.MeshStandardMaterial({
        color: '#070a17',
        roughness: 0.55,
        metalness: 0.6,
      });
      materials.push(towerMat);

      const stripGeo = new THREE.BoxGeometry(0.18, 12, 0.18);
      geometries.push(stripGeo);
      const stripColors = ['#2DF3FF', '#FF2BD6', '#8A3CFF', '#FF1744', '#2F5BFF'];
      const stripMats = stripColors.map((c) => {
        const m = new THREE.MeshBasicMaterial({ color: c });
        materials.push(m);
        return m;
      });

      const towerCount = isMobile ? 16 : 38;
      for (let i = 0; i < towerCount; i++) {
        const h = 14 + (i % 5) * 7;
        const w = 4.2 + (i % 3) * 2.2;
        const tGeo = new THREE.BoxGeometry(w, h, w);
        geometries.push(tGeo);

        const tower = new THREE.Mesh(tGeo, towerMat);
        const side = i % 2 === 0 ? -1 : 1;
        const x = side * (16 + (i % 4) * 4.2);
        const z = 12 - i * 4.8;
        tower.position.set(x, h / 2 - 3.5, z);
        scene.add(tower);

        const strip = new THREE.Mesh(stripGeo, stripMats[i % stripMats.length]);
        strip.position.set(x - side * (w / 2 + 0.1), 4, z + w / 2);
        scene.add(strip);
      }

      // Floating neon dust particles
      const pCount = isMobile ? 120 : 280;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 34;
        pPos[i * 3 + 1] = Math.random() * 16 - 2;
        pPos[i * 3 + 2] = 10 - Math.random() * 185;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: '#2DF3FF',
        size: 0.085,
        transparent: true,
        opacity: 0.55,
      });
      geometries.push(pGeo);
      materials.push(pMat);
      scene.add(new THREE.Points(pGeo, pMat));

      // Fly-through spline
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.6, 12),
        new THREE.Vector3(-2.0, 1.8, -14),
        new THREE.Vector3(2.4, 1.6, -42),
        new THREE.Vector3(-2.1, 1.5, -72),
        new THREE.Vector3(0.4, 1.6, -102),
        new THREE.Vector3(1.2, 1.4, -130),
      ]);

      // District Billboards with TSL scanline shader
      const districts = buildDistricts();
      const interactiveMeshes = [];

      const panelGeo = new THREE.PlaneGeometry(8.4, 4.6);
      const frameGeo = new THREE.BoxGeometry(8.8, 5.0, 0.24);
      const legGeo = new THREE.CylinderGeometry(0.12, 0.14, 6.2, 8);
      const haloGeo = new THREE.PlaneGeometry(9.2, 5.4);
      const frameMat = new THREE.MeshStandardMaterial({
        color: '#090b18',
        roughness: 0.3,
        metalness: 0.8,
      });
      geometries.push(panelGeo, frameGeo, legGeo, haloGeo);
      materials.push(frameMat);

      districts.forEach((d, idx) => {
        const group = new THREE.Group();
        group.position.set(d.pos[0], d.pos[1], d.pos[2]);
        group.rotation.y = d.rotY;

        const backing = new THREE.Mesh(frameGeo, frameMat);
        backing.position.z = -0.15;
        group.add(backing);

        const legL = new THREE.Mesh(legGeo, frameMat);
        legL.position.set(-3.4, -4.8, -0.15);
        const legR = legL.clone();
        legR.position.x = 3.4;
        group.add(legL, legR);

        const tex = makeBillboardTexture(d.title, d.subtitle, d.lines, d.accent, d.jp);
        textures.push(tex);

        const mat = new THREE.MeshBasicNodeMaterial({
          transparent: true,
          side: THREE.DoubleSide,
        });
        const texColor = texture(tex, uv());
        const scan = sin(uv().y.mul(210).add(time.mul(2.8))).mul(0.05).add(0.95);
        const pulse = sin(time.mul(1.5).add(idx * 0.7)).mul(0.04).add(0.98);
        mat.colorNode = texColor.rgb.mul(scan).mul(pulse);
        mat.opacityNode = texColor.a;
        materials.push(mat);

        const mesh = new THREE.Mesh(panelGeo, mat);
        mesh.userData = { info: d.modal };
        group.add(mesh);

        const haloMat = new THREE.MeshBasicMaterial({
          color: d.accent,
          transparent: true,
          opacity: 0.28,
          side: THREE.DoubleSide,
        });
        materials.push(haloMat);
        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.position.z = -0.32;
        group.add(halo);

        // Outer neon glow rim strips
        const glowRimGeo = new THREE.PlaneGeometry(9.6, 5.8);
        const glowRimMat = new THREE.MeshBasicMaterial({
          color: d.accent,
          transparent: true,
          opacity: 0.1,
          side: THREE.DoubleSide,
        });
        geometries.push(glowRimGeo);
        materials.push(glowRimMat);
        const glowRim = new THREE.Mesh(glowRimGeo, glowRimMat);
        glowRim.position.z = -0.45;
        group.add(glowRim);

        scene.add(group);
        interactiveMeshes.push(mesh);
      });

      // Red Mascot Head + Cube-Robot Row near Hero Gate
      const mascotGeo = new THREE.BoxGeometry(1.5, 1.15, 1.15);
      const mascotMat = new THREE.MeshStandardMaterial({
        color: '#0b0d1a',
        emissive: '#3b0012',
        roughness: 0.35,
      });
      const eyeGeo = new THREE.SphereGeometry(0.14, 12, 12);
      const eyeMat = new THREE.MeshBasicMaterial({ color: '#FF1744' });
      const botGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
      geometries.push(mascotGeo, eyeGeo, botGeo);
      materials.push(mascotMat, eyeMat);

      const mascot = new THREE.Mesh(mascotGeo, mascotMat);
      mascot.position.set(0, -1.5, -2.5);
      scene.add(mascot);

      const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
      eyeL.position.set(-0.34, 0.12, 0.58);
      const eyeR = eyeL.clone();
      eyeR.position.x = 0.34;
      mascot.add(eyeL, eyeR);

      for (let i = -2; i <= 2; i++) {
        if (i === 0) continue;
        const bot = new THREE.Mesh(botGeo, eyeMat);
        bot.position.set(i * 1.1, -1.8, -3.2);
        scene.add(bot);
      }

      // Interaction: Wheel, Touch Swipe, Pointer Parallax & Raycasting, Keyboard
      let mouseX = 0;
      let mouseY = 0;
      let touchStartY = 0;
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2();

      const onWheel = (e) => {
        targetProgressRef.current = Math.max(
          0,
          Math.min(1, targetProgressRef.current + e.deltaY * 0.00055)
        );
      };

      const onTouchStart = (e) => {
        if (e.touches.length > 0) touchStartY = e.touches[0].clientY;
      };

      const onTouchMove = (e) => {
        if (e.touches.length === 0) return;
        const dy = touchStartY - e.touches[0].clientY;
        touchStartY = e.touches[0].clientY;
        targetProgressRef.current = Math.max(
          0,
          Math.min(1, targetProgressRef.current + dy * 0.0014)
        );
      };

      const onPointerMove = (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

        if (!isMobile) {
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(interactiveMeshes);
          onHoverDistrict?.(hits.length > 0);
        }
      };

      const onClick = (e) => {
        if (e.target !== renderer.domElement) return;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(interactiveMeshes);
        if (hits.length > 0) {
          onSelectDistrict?.(hits[0].object.userData.info);
        }
      };

      const onKeyDown = (e) => {
        if (e.key === 'ArrowUp' || e.key.toLowerCase() === 'w' || e.key === ' ') {
          targetProgressRef.current = Math.min(1, targetProgressRef.current + 0.045);
        } else if (e.key === 'ArrowDown' || e.key.toLowerCase() === 's') {
          targetProgressRef.current = Math.max(0, targetProgressRef.current - 0.045);
        }
      };

      const onResize = () => {
        if (!container || !renderer || disposed) return;
        const mobileNow = window.innerWidth < 768;
        camera.fov = mobileNow ? 76 : 64;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
      };

      window.addEventListener('wheel', onWheel, { passive: true });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: true });
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('click', onClick);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('resize', onResize);

      let lastTime = performance.now();
      let frameCount = 0;
      let fpsTimer = lastTime;

      const animate = (now) => {
        if (disposed) return;
        rafId = requestAnimationFrame(animate);

        if (pausedRef.current) {
          lastTime = now;
          return;
        }

        const dt = now - lastTime;
        lastTime = now;
        frameCount++;
        if (now - fpsTimer >= 500) {
          onTelemetry?.({
            fps: Math.round((frameCount * 1000) / (now - fpsTimer)),
            frameMs: Number(dt.toFixed(1)),
          });
          frameCount = 0;
          fpsTimer = now;
        }

        const jx = joystickRef?.current?.x || 0;
        const jy = joystickRef?.current?.y || 0;
        const isGoing = Boolean(goPressedRef?.current);

        // Mobile GO button or joystick up/down drives smooth forward/backward flight
        if (isGoing) {
          targetProgressRef.current = Math.min(1, targetProgressRef.current + dt * 0.00026);
        } else if (Math.abs(jy) > 0.15) {
          targetProgressRef.current = Math.max(
            0,
            Math.min(1, targetProgressRef.current - jy * dt * 0.00018)
          );
        }

        progressRef.current += (targetProgressRef.current - progressRef.current) * 0.065;
        onProgressChange?.(progressRef.current);

        const pos = curve.getPointAt(progressRef.current);
        const lookPos = curve.getPointAt(Math.min(1, progressRef.current + 0.06));

        const px = reducedMotion ? 0 : mouseX * 0.85;
        const py = reducedMotion ? 0 : mouseY * 0.4;
        camera.position.set(pos.x + px, pos.y - py, pos.z);

        // Allow joystick X/Y to pan and look around the entire 3D space freely
        const lookOffsetX = reducedMotion ? 0 : jx * 11;
        const lookOffsetY = reducedMotion ? 0 : -jy * 4.5;
        camera.lookAt(
          lookPos.x + lookOffsetX,
          lookPos.y + lookOffsetY,
          lookPos.z - 12
        );

        if (!reducedMotion) {
          mascot.position.y = -1.5 + Math.sin(now * 0.002) * 0.14;
        }
        renderer.render(scene, camera);
      };

      rafId = requestAnimationFrame(animate);

      return () => {
        window.removeEventListener('wheel', onWheel);
        window.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('click', onClick);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', onResize);
      };
    }

    let cleanupListeners = null;
    init().then((cleanup) => {
      cleanupListeners = cleanup;
    });

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (typeof cleanupListeners === 'function') cleanupListeners();
      textures.forEach((t) => t.dispose());
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      if (renderer) {
        if (renderer.domElement?.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
        renderer.dispose();
      }
    };
  }, [reducedMotion, targetProgressRef, joystickRef, goPressedRef, onProgressChange, onSelectDistrict, onHoverDistrict, onTelemetry, onBackendReady]);

  return <div ref={mountRef} className="virtual-city__mount" />;
}
