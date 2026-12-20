import { useMemo } from 'react';

const DESKTOP_PANELS = [
  { top: '6%', left: '2%', w: '190px', z: -90, tone: 'cyan', label: 'SYS.ONLINE', jp: 'オンライン', bars: true },
  { top: '8%', left: '22%', w: '165px', z: -150, tone: 'purple', label: 'USER POINT', jp: 'ユーザー', barcode: true },
  { top: '5%', right: '21%', w: '185px', z: -110, tone: 'blue', label: 'VIRTUAL CITY', jp: '接続中', bars: true },
  { top: '7%', right: '2%', w: '195px', z: -60, tone: 'red', label: 'ACCESS GRANTED', jp: 'システム', hazard: true },
  { top: '26%', left: '1%', w: '175px', z: -40, tone: 'purple', label: 'SEO // SEMRUSH', jp: '検索分析', hazard: true },
  { top: '29%', right: '1.5%', w: '185px', z: -80, tone: 'cyan', label: 'CAMPAIGN NET', jp: 'ミッション', barcode: true },
  { top: '48%', left: '3%', w: '195px', z: -130, tone: 'red', label: 'NODE // TOKYO-04', jp: '稼働中', bars: true },
  { top: '50%', right: '3%', w: '180px', z: -120, tone: 'purple', label: 'MARKET INTEL', jp: 'データ', hazard: true },
  { top: '69%', left: '2%', w: '185px', z: -70, tone: 'blue', label: 'CLIENT SYNC', jp: '同期完了', barcode: true },
  { top: '72%', right: '2%', w: '195px', z: -50, tone: 'cyan', label: 'GROWTH ENGINE', jp: '戦略', bars: true },
  { top: '84%', left: '20%', w: '175px', z: -140, tone: 'purple', label: 'VISHAL // UNIT-01', jp: 'オンライン', hazard: true },
  { top: '84%', right: '20%', w: '175px', z: -140, tone: 'red', label: 'SIGNAL LOCKED', jp: '接続中', barcode: true },
];

const RED_DOTS = [
  { top: '18%', left: '16%' },
  { top: '21%', right: '15%' },
  { top: '62%', left: '14%' },
  { top: '64%', right: '14%' },
  { top: '82%', left: '49%' },
];

const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 96}%`,
  top: `${(i * 23 + 11) % 92}%`,
  delay: `${(i % 5) * 0.9}s`,
}));

export function VirtualCityBackdrop({
  pointer = { x: 0, y: 0 },
  scrollDepth = 0,
  dimmed = false,
  isMobile = false,
  reducedMotion = false,
  paused = false,
}) {
  const panels = useMemo(() => {
    if (!isMobile) return DESKTOP_PANELS;
    // Reduced ~40% panel count on mobile
    return DESKTOP_PANELS.filter((_, idx) => idx % 2 === 0).slice(0, 5);
  }, [isMobile]);

  const particles = useMemo(() => {
    if (reducedMotion) return [];
    return isMobile ? PARTICLES.slice(0, 6) : PARTICLES;
  }, [isMobile, reducedMotion]);

  const wallTransform = reducedMotion
    ? 'none'
    : isMobile
    ? `translate3d(0, ${-scrollDepth * 12}px, 0)`
    : `rotateX(${-pointer.y * 5}deg) rotateY(${pointer.x * 6}deg) translate3d(${-pointer.x * 16}px, ${
        -pointer.y * 12 - scrollDepth * 18
      }px, ${Math.min(scrollDepth * 40, 120)}px)`;

  return (
    <div className="virtual-city" aria-hidden="true">
      <div
        className={`virtual-city__wall ${dimmed ? 'virtual-city__wall--dimmed' : ''}`}
        style={{ transform: wallTransform }}
      >
        {panels.map((p, idx) => (
          <div
            key={idx}
            className={`vc-panel ${p.tone !== 'cyan' ? `vc-panel--${p.tone}` : ''}`}
            style={{
              top: p.top,
              left: p.left,
              right: p.right,
              width: p.w,
              transform: isMobile ? 'none' : `translateZ(${p.z}px)`,
            }}
          >
            <div className="vc-panel__head">
              <span>{p.label}</span>
              {p.hazard && <span className="vc-hazard" />}
            </div>
            <div>{p.jp} // 0{idx + 1}</div>
            {p.bars && (
              <div className="vc-bars">
                <span style={{ height: '45%' }} />
                <span style={{ height: '80%' }} />
                <span style={{ height: '60%' }} />
                <span style={{ height: '95%' }} />
                <span style={{ height: '50%' }} />
              </div>
            )}
            {p.barcode && <div className="vc-barcode" />}
          </div>
        ))}

        {!isMobile &&
          RED_DOTS.map((dot, idx) => (
            <div key={idx} className="vc-red-dot" style={{ top: dot.top, left: dot.left, right: dot.right }} />
          ))}
      </div>

      {particles.length > 0 && (
        <div className={`vc-particles ${paused ? 'vc-particles--paused' : ''}`}>
          {particles.map((pt) => (
            <span
              key={pt.id}
              className="vc-particle"
              style={{ left: pt.left, top: pt.top, animationDelay: pt.delay }}
            />
          ))}
        </div>
      )}

      <div className="vc-scanlines" />
      <div className="vc-vignette" />
    </div>
  );
}
