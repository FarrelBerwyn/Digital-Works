import React, { useEffect, useRef, useState } from 'react';
import { PixelHalo } from './PixelHalo';

const PICK_PIXELS = ['#ffffff', '#fff4cf', '#ffe9a8', '#ffd166', '#cfe6ff', '#8cc2f5'];
import {
  ADVANTAGE_NODES,
  DIGITAL_SOLUTION_NODES,
  Lang,
  OrbitNodeItem,
  UI_COPY,
} from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { OrbitCenterIcon } from './OrbitCenterIcons';
import { IkonArrowRight, SEAL_PATH } from './SealDefs';

interface EcosystemSectionProps {
  lang: Lang;
  onNavigate: (path: string) => void;
  showSolutionsOrbit?: boolean;
}

interface Offset {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface InteractiveOrbitProps {
  sectionId: string;
  panelId: string;
  sectionClassName?: string;
  kicker: string;
  title: string;
  lead: string;
  dragHint: string;
  nodes: OrbitNodeItem[];
  lang: Lang;
  onAction: (href: string) => void;
}

const InteractiveOrbitSection: React.FC<InteractiveOrbitProps> = ({
  sectionId,
  panelId,
  sectionClassName = '',
  kicker,
  title,
  lead,
  dragHint,
  nodes,
  lang,
  onAction,
}) => {
  const [activeId, setActiveId] = useState<string>(nodes[0].id);

  // Spring physics for the 7 orbital nodes
  const orbitRef = useRef<HTMLDivElement>(null);
  const [offsets, setOffsets] = useState<Record<string, Offset>>(() =>
    Object.fromEntries(nodes.map((n) => [n.id, { x: 0, y: 0, vx: 0, vy: 0 }]))
  );
  const draggingRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);
  const offsetsRef = useRef(offsets);
  offsetsRef.current = offsets;

  const activeNode = nodes.find((n) => n.id === activeId) || nodes[0];

  const selectNode = (id: string) => {
    if (id === activeId) return;
    sfx.play('pixel');
    setActiveId(id);
  };

  useEffect(() => {
    let raf = 0;
    const step = () => {
      const current = offsetsRef.current;
      let anyMoving = false;
      const next: Record<string, Offset> = {};

      for (const node of nodes) {
        const o = current[node.id] || { x: 0, y: 0, vx: 0, vy: 0 };
        if (draggingRef.current?.id === node.id) {
          next[node.id] = o;
          continue;
        }
        if (
          Math.abs(o.x) > 0.15 ||
          Math.abs(o.y) > 0.15 ||
          Math.abs(o.vx) > 0.1 ||
          Math.abs(o.vy) > 0.1
        ) {
          anyMoving = true;
          const ax = -0.14 * o.x;
          const ay = -0.14 * o.y;
          const vx = (o.vx + ax) * 0.78;
          const vy = (o.vy + ay) * 0.78;
          next[node.id] = { x: o.x + vx, y: o.y + vy, vx, vy };
        } else {
          next[node.id] = { x: 0, y: 0, vx: 0, vy: 0 };
        }
      }

      if (anyMoving) {
        setOffsets(next);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [nodes]);

  const handlePointerDown = (id: string, e: React.PointerEvent<HTMLButtonElement>) => {
    if (window.innerWidth <= 699) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const cur = offsetsRef.current[id] || { x: 0, y: 0, vx: 0, vy: 0 };
    draggingRef.current = {
      id,
      startX: e.clientX - cur.x,
      startY: e.clientY - cur.y,
      moved: false,
    };
    selectNode(id);
  };

  const handlePointerMove = (id: string, e: React.PointerEvent<HTMLButtonElement>) => {
    const drag = draggingRef.current;
    if (!drag || drag.id !== id) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.hypot(dx, dy) > 4) drag.moved = true;
    const clampedX = Math.max(-95, Math.min(95, dx));
    const clampedY = Math.max(-95, Math.min(95, dy));
    setOffsets((prev) => ({
      ...prev,
      [id]: { x: clampedX, y: clampedY, vx: 0, vy: 0 },
    }));
  };

  const handlePointerUp = (id: string) => {
    if (draggingRef.current?.id === id) {
      draggingRef.current = null;
      sfx.play('tick');
    }
  };

  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const on = () => setNarrow(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const getBasePct = (angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    // on phones the pills are wide relative to the ring: spread the lower pair apart
    const spread = narrow && Math.sin(rad) > 0.6 ? 1.4 : 1;
    return {
      left: 50 + Math.cos(rad) * 41 * spread,
      top: 50 + Math.sin(rad) * 41,
    };
  };

  return (
    <section className={`sec blue eco-section ${sectionClassName}`.trim()} id={sectionId}>
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker" data-reveal="kicker">{kicker}</span>
          <h2 className="h-sec" data-reveal="headline">{title}</h2>
          <p className="lead" data-reveal="desc">{lead}</p>
        </div>

        <div className="eco springy">
          <div className="orbit" ref={orbitRef} data-reveal="visual">
            <svg className="links" viewBox="0 0 100 100" aria-hidden="true">
              {nodes.map((node) => {
                const base = getBasePct(node.angleDeg);
                const rect = orbitRef.current?.getBoundingClientRect();
                const off = offsets[node.id] || { x: 0, y: 0 };
                const ox = rect && rect.width ? (off.x / rect.width) * 100 : 0;
                const oy = rect && rect.height ? (off.y / rect.height) * 100 : 0;
                const ex = base.left + ox;
                const ey = base.top + oy;
                const mx = (50 + ex) / 2 + (ey - 50) * 0.14;
                const my = (50 + ey) / 2 - (ex - 50) * 0.14;
                return (
                  <path
                    key={node.id}
                    className={activeId === node.id ? 'on' : ''}
                    d={`M50 50Q${mx.toFixed(2)} ${my.toFixed(2)} ${ex.toFixed(2)} ${ey.toFixed(2)}`}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>

            <div className="core">
              <svg className="seal" viewBox="0 0 100 100" aria-hidden="true">
                <path d={SEAL_PATH} fill="currentColor" />
              </svg>
              <div className="core-head">
                <div key={activeNode.id} className="core-icon-stage">
                  <OrbitCenterIcon id={activeNode.id} />
                </div>
              </div>
            </div>

            {nodes.map((node) => {
              const base = getBasePct(node.angleDeg);
              const off = offsets[node.id] || { x: 0, y: 0 };
              const isDragging = draggingRef.current?.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  className={`node ${isDragging ? 'dragging' : ''}`}
                  style={{
                    left: `${base.left}%`,
                    top: `${base.top}%`,
                    transform: `translate(-50%, -50%) translate3d(${off.x}px, ${off.y}px, 0)`,
                  }}
                  aria-pressed={activeId === node.id}
                  aria-controls={panelId}
                  data-cursor="drag"
                  data-cursor-label={dragHint}
                  onMouseEnter={() => selectNode(node.id)}
                  onFocus={() => selectNode(node.id)}
                  onClick={() => selectNode(node.id)}
                  onPointerDown={(e) => handlePointerDown(node.id, e)}
                  onPointerMove={(e) => handlePointerMove(node.id, e)}
                  onPointerUp={() => handlePointerUp(node.id)}
                  onPointerCancel={() => handlePointerUp(node.id)}
                >
                  <span className="pill">
                    {node.name}
                    {activeId === node.id && <PixelHalo palette={PICK_PIXELS} pad={30} reach={20} />}
                  </span>
                </button>
              );
            })}
          </div>

          <article className="panel" id={panelId} aria-live="polite" data-reveal="card">
            <div key={activeNode.id} className="panel-body-swap">
              <span className="cat">{activeNode.cat[lang]}</span>
              <h3>{activeNode.title[lang]}</h3>
              <p>{activeNode.summary[lang]}</p>

              <ul className="panel-points">
                {activeNode.points[lang].map((point, idx) => (
                  <li key={idx}>
                    <span className="panel-point-dot" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="row">
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    sfx.play('plop');
                    onAction(activeNode.href);
                  }}
                >
                  {activeNode.ctaLabel[lang]}
                  <IkonArrowRight />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({
  lang,
  onNavigate,
  showSolutionsOrbit = false,
}) => {
  const t = UI_COPY[lang];

  const handleAction = (href: string) => {
    if (href.startsWith('#')) {
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }
    onNavigate(href);
  };

  return (
    <>
      {showSolutionsOrbit && (
        <InteractiveOrbitSection
          sectionId="ekosistem"
          panelId="eco-panel"
          kicker={t.eco.kicker}
          title={t.eco.title}
          lead={t.eco.lead}
          dragHint={t.eco.dragHint}
          nodes={DIGITAL_SOLUTION_NODES}
          lang={lang}
          onAction={handleAction}
        />
      )}

      <InteractiveOrbitSection
        sectionId="keunggulan"
        panelId="advantages-panel"
        sectionClassName="eco-advantages"
        kicker={t.advantages.kicker}
        title={t.advantages.title}
        lead={t.advantages.lead}
        dragHint={t.eco.dragHint}
        nodes={ADVANTAGE_NODES}
        lang={lang}
        onAction={handleAction}
      />
    </>
  );
};
