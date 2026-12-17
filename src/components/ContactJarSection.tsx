import React, { useEffect, useRef, useState } from 'react';
import { Lang, MascotMood, UI_COPY } from '../data/fusionifyData';
import { sfx } from '../utils/sfx';
import { MascotHead } from './MascotSvg';
import { IkonExternal } from './SealDefs';

interface ContactJarSectionProps {
  lang: Lang;
  onToast: (msg: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'me' | 'sticker';
  text?: string;
  mood?: MascotMood;
}

interface StickerItem {
  id: number;
  mood: MascotMood;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
}

const STICKER_MOODS: MascotMood[] = ['happy', 'wink', 'shy', 'glasses', 'smile', 'confused', 'angry'];

export const ContactJarSection: React.FC<ContactJarSectionProps> = ({ lang, onToast }) => {
  const t = UI_COPY[lang];

  // Live Bogor Time (WIB / Asia/Jakarta)
  const [bogorTime, setBogorTime] = useState('--:--');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setBogorTime(formatted);
      } catch {
        const now = new Date();
        const utc = now.getTime() + now.getTimezoneOffset() * 60000;
        const wib = new Date(utc + 7 * 3600000);
        setBogorTime(
          `${String(wib.getHours()).padStart(2, '0')}:${String(wib.getMinutes()).padStart(2, '0')}`
        );
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 10000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@fusionify.id');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = 'hello@fusionify.id';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    sfx.play('plop');
    setCopied(true);
    onToast(t.contact.copiedToast);
    window.setTimeout(() => setCopied(false), 2000);
  };

  // FUSIONIFY BOT interactive state
  type ChatStep = 'topic' | 'name' | 'msg' | 'ready' | 'done';
  const [chatStep, setChatStep] = useState<ChatStep>('topic');
  const [typing, setTyping] = useState(false);
  const [topic, setTopic] = useState('');
  const [userName, setUserName] = useState('');
  const [userMsg, setUserMsg] = useState('');
  const [inputVal, setInputVal] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: 'init-sticker', sender: 'sticker', mood: 'wink' },
    { id: 'init-1', sender: 'bot', text: UI_COPY[lang].contact.bot.greet1 },
    { id: 'init-2', sender: 'bot', text: UI_COPY[lang].contact.bot.greet2 },
  ]);

  const chatLogRef = useRef<HTMLDivElement>(null);
  const botTimerRef = useRef<number | null>(null);

  // Sync initial messages when language switches before user starts interacting
  useEffect(() => {
    if (chatStep === 'topic' && !typing && messages.length === 3) {
      setMessages([
        { id: 'init-sticker', sender: 'sticker', mood: 'wink' },
        { id: 'init-1', sender: 'bot', text: t.contact.bot.greet1 },
        { id: 'init-2', sender: 'bot', text: t.contact.bot.greet2 },
      ]);
    }
  }, [lang, t.contact.bot.greet1, t.contact.bot.greet2, chatStep, typing, messages.length]);

  useEffect(() => {
    const el = chatLogRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, typing, chatStep]);

  useEffect(() => {
    return () => {
      if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    };
  }, []);

  const queueBotReply = (replyText: string, nextStep: ChatStep, delay = 440) => {
    setTyping(true);
    if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    botTimerRef.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: `bot-${Date.now()}-${Math.random()}`, sender: 'bot', text: replyText },
      ]);
      setChatStep(nextStep);
      sfx.play('tick');
    }, delay);
  };

  const handleTopicPick = (picked: string) => {
    sfx.play('plop');
    setTopic(picked);
    setMessages((prev) => [...prev, { id: `me-${Date.now()}`, sender: 'me', text: picked }]);
    queueBotReply(t.contact.bot.askName, 'name');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputVal.trim();
    if (!cleaned || typing) return;
    setInputVal('');

    if (chatStep === 'name') {
      sfx.play('plop');
      setUserName(cleaned);
      setMessages((prev) => [...prev, { id: `me-${Date.now()}`, sender: 'me', text: cleaned }]);
      queueBotReply(t.contact.bot.askMsg, 'msg');
    } else if (chatStep === 'msg') {
      sfx.play('chime');
      setUserMsg(cleaned);
      setMessages((prev) => [...prev, { id: `me-${Date.now()}`, sender: 'me', text: cleaned }]);
      queueBotReply(t.contact.bot.ready, 'ready', 520);
    }
  };

  const handleDispatched = () => {
    sfx.play('chime');
    setMessages((prev) => [
      ...prev,
      { id: `bot-done-${Date.now()}`, sender: 'bot', text: t.contact.bot.done },
    ]);
    setChatStep('done');
  };

  const handleRestart = () => {
    sfx.play('tick');
    setTopic('');
    setUserName('');
    setUserMsg('');
    setInputVal('');
    setTyping(false);
    setChatStep('topic');
    setMessages([
      { id: `sticker-${Date.now()}`, sender: 'sticker', mood: 'wink' },
      { id: `g1-${Date.now()}`, sender: 'bot', text: t.contact.bot.greet1 },
      { id: `g2-${Date.now()}`, sender: 'bot', text: t.contact.bot.greet2 },
    ]);
  };

  const compiledBody = `${t.contact.bot.hello} ${userName}.\n${t.contact.bot.need}: ${topic}\n\n${userMsg}`;
  const waHref = `https://wa.me/6283111380628?text=${encodeURIComponent(compiledBody)}`;
  const mailSubject = `[Digital Works Studio] ${topic} — ${userName}`;
  const mailHref = `mailto:hello@fusionify.id?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(compiledBody)}`;

  // 2D Physics Sticker Jar
  const boxRef = useRef<HTMLDivElement>(null);
  const stickerElsRef = useRef<Map<number, HTMLDivElement>>(new Map());
  const stickersRef = useRef<StickerItem[]>([
    { id: 1, mood: 'smile', x: 90, y: 40, vx: 1.8, vy: 0, rot: -8, vr: 0.4 },
    { id: 2, mood: 'wink', x: 220, y: 20, vx: -1.4, vy: 1, rot: 12, vr: -0.5 },
    { id: 3, mood: 'glasses', x: 350, y: 55, vx: 1.1, vy: 0.5, rot: 4, vr: 0.3 },
  ]);
  const [stickerList, setStickerList] = useState<{ id: number; mood: MascotMood }[]>(() =>
    stickersRef.current.map((s) => ({ id: s.id, mood: s.mood }))
  );
  const nextIdRef = useRef(4);

  const dragRef = useRef<{
    id: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    vx: number;
    vy: number;
  } | null>(null);
  const [heldId, setHeldId] = useState<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;

    const tick = () => {
      const box = boxRef.current;
      if (box) {
        const w = box.clientWidth || 500;
        const h = box.clientHeight || 220;
        const size = w < 520 ? 56 : 68;
        const radius = size * 0.45;
        const floorY = h - 14 - size;
        const list = stickersRef.current;

        for (let i = 0; i < list.length; i++) {
          const s = list[i];
          if (dragRef.current?.id === s.id) continue;

          if (!reduced) {
            s.vy += 0.44;
            s.vx *= 0.994;
            s.vy *= 0.996;
            s.vr *= 0.985;

            s.x += s.vx;
            s.y += s.vy;
            s.rot += s.vr;
          }

          if (s.x < 6) {
            s.x = 6;
            s.vx = Math.abs(s.vx) * 0.65;
            s.vr += s.vy * 0.08;
          } else if (s.x > w - size - 6) {
            s.x = w - size - 6;
            s.vx = -Math.abs(s.vx) * 0.65;
            s.vr -= s.vy * 0.08;
          }

          if (s.y < 4) {
            s.y = 4;
            s.vy = Math.abs(s.vy) * 0.55;
          } else if (s.y > floorY) {
            s.y = floorY;
            if (Math.abs(s.vy) > 1.8) {
              s.vy = -Math.abs(s.vy) * 0.56;
              s.vx *= 0.92;
              s.vr = s.vx * 0.7;
            } else {
              s.vy = 0;
              s.vx *= 0.88;
              s.vr *= 0.85;
            }
          }
        }

        // Circle-circle soft collisions
        const minDist = radius * 1.9;
        for (let i = 0; i < list.length; i++) {
          for (let j = i + 1; j < list.length; j++) {
            const a = list[i];
            const b = list[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.01;
            if (dist < minDist) {
              const overlap = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const ny = dy / dist;
              if (dragRef.current?.id !== a.id) {
                a.x -= nx * overlap;
                a.y -= ny * overlap;
              }
              if (dragRef.current?.id !== b.id) {
                b.x += nx * overlap;
                b.y += ny * overlap;
              }
              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const velAlongNormal = rvx * nx + rvy * ny;
              if (velAlongNormal < 0) {
                const impulse = -0.65 * velAlongNormal;
                if (dragRef.current?.id !== a.id) {
                  a.vx -= impulse * nx;
                  a.vy -= impulse * ny;
                }
                if (dragRef.current?.id !== b.id) {
                  b.vx += impulse * nx;
                  b.vy += impulse * ny;
                }
              }
            }
          }
        }

        // Apply transforms directly for 60fps smoothness
        for (const s of list) {
          const el = stickerElsRef.current.get(s.id);
          if (el) {
            el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${s.rot.toFixed(1)}deg)`;
          }
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stickerList.length]);

  const spawnSticker = (clientX?: number, clientY?: number) => {
    const box = boxRef.current;
    const w = box ? box.clientWidth : 500;
    const size = w < 520 ? 56 : 68;
    let x = Math.random() * Math.max(60, w - size - 20) + 10;
    let y = 14;

    if (box && clientX !== undefined && clientY !== undefined) {
      const rect = box.getBoundingClientRect();
      x = Math.max(8, Math.min(w - size - 8, clientX - rect.left - size / 2));
      y = Math.max(8, Math.min(rect.height - size - 20, clientY - rect.top - size / 2));
    }

    const mood = STICKER_MOODS[(nextIdRef.current - 1) % STICKER_MOODS.length];
    const newItem: StickerItem = {
      id: nextIdRef.current++,
      mood,
      x,
      y,
      vx: (Math.random() - 0.5) * 9,
      vy: -4 - Math.random() * 4,
      rot: (Math.random() - 0.5) * 30,
      vr: (Math.random() - 0.5) * 6,
    };

    const current = stickersRef.current;
    const trimmed = current.length >= 16 ? current.slice(1) : current;
    stickersRef.current = [...trimmed, newItem];
    setStickerList(stickersRef.current.map((s) => ({ id: s.id, mood: s.mood })));
    sfx.play('bounce');
  };

  const handleBoxClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.jar-sticker')) return;
    spawnSticker(e.clientX, e.clientY);
  };

  const handleStickerPointerDown = (id: number, e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const box = boxRef.current;
    const target = stickersRef.current.find((s) => s.id === id);
    if (!box || !target) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = box.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    dragRef.current = {
      id,
      offsetX: px - target.x,
      offsetY: py - target.y,
      lastX: px,
      lastY: py,
      vx: 0,
      vy: 0,
    };
    setHeldId(id);
    sfx.play('poke');
  };

  const handleStickerPointerMove = (id: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.id !== id) return;
    const box = boxRef.current;
    const target = stickersRef.current.find((s) => s.id === id);
    if (!box || !target) return;
    const rect = box.getBoundingClientRect();
    const size = rect.width < 520 ? 56 : 68;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    dragRef.current.vx = (px - dragRef.current.lastX) * 0.85;
    dragRef.current.vy = (py - dragRef.current.lastY) * 0.85;
    dragRef.current.lastX = px;
    dragRef.current.lastY = py;

    target.x = Math.max(4, Math.min(rect.width - size - 4, px - dragRef.current.offsetX));
    target.y = Math.max(4, Math.min(rect.height - size - 14, py - dragRef.current.offsetY));
  };

  const handleStickerPointerUp = (id: number) => {
    if (!dragRef.current || dragRef.current.id !== id) return;
    const target = stickersRef.current.find((s) => s.id === id);
    if (target) {
      target.vx = Math.max(-18, Math.min(18, dragRef.current.vx));
      target.vy = Math.max(-18, Math.min(18, dragRef.current.vy));
      target.vr = target.vx * 0.8;
    }
    dragRef.current = null;
    setHeldId(null);
    sfx.play('bounce');
  };

  return (
    <section className="sec tint" id="kontak">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker" data-reveal="kicker">{t.contact.kicker}</span>
          <h2 className="h-sec" data-reveal="headline">{t.contact.title}</h2>
          <p className="lead" data-reveal="desc">{t.contact.lead}</p>
        </div>

        <div className="contact-grid">
          <div data-reveal="section">
            <p className="kicker">{t.contact.orDirect}</p>
            <div className="contact-direct">
              <div className="cd-row">
                <div className="cd-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </div>
                <a className="cd-link" href="mailto:hello@fusionify.id">
                  <small>Email</small>
                  <span>hello@fusionify.id</span>
                </a>
                <button
                  type="button"
                  className={`cd-copy ${copied ? 'done' : ''}`}
                  onClick={handleCopyEmail}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  {t.contact.copy}
                </button>
              </div>

              <div className="cd-row">
                <div className="cd-ico wa" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1.1-3.3A8.5 8.5 0 1 1 20 11.5Z" />
                    <path d="M9.5 9.2c.4 1.6 1.7 3.1 3.4 4 .5.3 1.1.2 1.5-.2l.7-.7c.3-.3.7-.3 1 0l1.2 1.1c.3.3.3.8 0 1.2-.8.9-2.2 1.2-3.5.7-2.4-.9-4.7-3.1-5.6-5.5-.5-1.3-.2-2.7.7-3.5.4-.3.9-.3 1.2 0l1.1 1.2c.3.3.3.7 0 1l-.7.7c-.3.3-.4.8-.2 1.3Z" />
                  </svg>
                </div>
                <a
                  className="cd-link"
                  href="https://wa.me/6283111380628"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <small>WhatsApp</small>
                  <span>+62 831-1138-0628</span>
                </a>
              </div>

              <div className="contact-meta">
                <div className="contact-meta-item">
                  <small>{t.contact.locationLabel}</small>
                  <span>{t.contact.locationValue}</span>
                </div>
                <div className="contact-meta-item">
                  <small>{t.contact.hoursLabel}</small>
                  <span>{t.contact.hoursValue}</span>
                </div>
              </div>

              <div className="cd-clock">
                <span className="seal-dot" aria-hidden="true" />
                <span>
                  {t.contact.clockPrefix}: <b>{bogorTime}</b> WIB
                </span>
              </div>
            </div>
          </div>

          <div className="chat" aria-label={t.contact.botTitle} data-reveal="card">
            <div className="chat-top">
              <div className="chat-avatar">
                <MascotHead mood="happy" className="w-full h-full" />
              </div>
              <div>
                <b>{t.contact.botTitle}</b>
                <span>{t.contact.botStatus}</span>
              </div>
            </div>

            <div className="chat-log" ref={chatLogRef}>
              {messages.map((m) =>
                m.sender === 'sticker' ? (
                  <div key={m.id} className="msg sticker">
                    <MascotHead mood={m.mood || 'wink'} className="w-full h-auto" />
                  </div>
                ) : (
                  <div key={m.id} className={`msg ${m.sender}`}>
                    {m.text}
                  </div>
                )
              )}

              {typing && (
                <div className="msg bot typing" aria-label="Typing">
                  <i />
                  <i />
                  <i />
                </div>
              )}

              {!typing && chatStep === 'topic' && (
                <div className="chips">
                  {t.contact.bot.chips.map((c) => (
                    <button key={c} type="button" onClick={() => handleTopicPick(c)}>
                      {c}
                    </button>
                  ))}
                </div>
              )}

              {!typing && chatStep === 'ready' && (
                <div className="chips">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDispatched}
                  >
                    {t.contact.bot.viaWa}
                    <IkonExternal />
                  </a>
                  <a href={mailHref} onClick={handleDispatched}>
                    {t.contact.bot.viaMail}
                  </a>
                  <button type="button" onClick={handleRestart}>
                    {t.contact.bot.restart}
                  </button>
                </div>
              )}

              {!typing && chatStep === 'done' && (
                <div className="chips">
                  <button type="button" onClick={handleRestart}>
                    {t.contact.bot.restart}
                  </button>
                </div>
              )}
            </div>

            <form
              className="chat-form"
              hidden={chatStep !== 'name' && chatStep !== 'msg'}
              onSubmit={handleFormSubmit}
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={chatStep === 'name' ? t.contact.bot.namePh : t.contact.bot.msgPh}
                aria-label={chatStep === 'name' ? t.contact.bot.namePh : t.contact.bot.msgPh}
              />
              <button type="submit">{t.contact.bot.send}</button>
            </form>
          </div>
        </div>

        <div className="jar" data-reveal="visual">
          <div className="jar-head">
            <p className="jar-hint">{t.contact.jarHint}</p>
            <button
              type="button"
              className="btn jar-add"
              onClick={() => spawnSticker()}
            >
              {t.contact.jarAdd}
            </button>
          </div>

          <div
            className="jar-box"
            ref={boxRef}
            onClick={handleBoxClick}
            role="application"
            aria-label={t.contact.jarHint}
          >
            {stickerList.map((st) => (
              <div
                key={st.id}
                ref={(el) => {
                  if (el) stickerElsRef.current.set(st.id, el);
                  else stickerElsRef.current.delete(st.id);
                }}
                className={`jar-sticker ${heldId === st.id ? 'held' : ''}`}
                onPointerDown={(e) => handleStickerPointerDown(st.id, e)}
                onPointerMove={(e) => handleStickerPointerMove(st.id, e)}
                onPointerUp={() => handleStickerPointerUp(st.id)}
                onPointerCancel={() => handleStickerPointerUp(st.id)}
              >
                <MascotHead mood={st.mood} className="w-full h-full drop-shadow-sm" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
