'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cats, countItems, money, num } from '@/lib/menu';
import { tc, td, ti, ui } from '@/lib/i18n';
import type { Category, Lang, Selection, SelectionEntry } from '@/lib/types';
import CategoryPanel from './CategoryPanel';
import SelectionSheet from './SelectionSheet';

const SEL_KEY = 'address-qr-selection';
const LANG_KEY = 'address-qr-lang';

export default function Menu() {
  const [lang, setLang] = useState<Lang>('nl');
  const [cat, setCat] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [sel, setSel] = useState<Selection>({});
  const [selOpen, setSelOpen] = useState(false);
  const heroVideo = useRef<HTMLVideoElement>(null);

  /* Restore persisted state after mount so server and client markup match. */
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SEL_KEY);
      if (raw) setSel(JSON.parse(raw) || {});
    } catch {}
    try {
      if (localStorage.getItem(LANG_KEY) === 'en') setLang('en');
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SEL_KEY, JSON.stringify(sel));
    } catch {}
  }, [sel]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
  }, [lang]);

  /* iOS will only autoplay a video that is muted before play() is called. */
  useEffect(() => {
    const el = heroVideo.current;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.volume = 0;
    el.setAttribute('muted', '');
    const keepMuted = () => {
      el.muted = true;
      el.volume = 0;
    };
    const go = () => {
      void el.play().catch(() => {});
    };
    el.addEventListener('volumechange', keepMuted);
    el.addEventListener('canplay', go, { once: true });
    go();
    return () => {
      el.removeEventListener('volumechange', keepMuted);
      el.removeEventListener('canplay', go);
    };
  }, []);

  const add = useCallback((key: string, meta: Omit<SelectionEntry, 'q'>) => {
    setSel((s) => ({ ...s, [key]: { ...meta, q: (s[key]?.q ?? 0) + 1 } }));
  }, []);

  const dec = useCallback((key: string) => {
    setSel((s) => {
      const cur = s[key];
      if (!cur) return s;
      const next = { ...s };
      if (cur.q <= 1) delete next[key];
      else next[key] = { ...cur, q: cur.q - 1 };
      if (!Object.keys(next).length) setSelOpen(false);
      return next;
    });
  }, []);

  const t = ui[lang];
  const q = query.trim().toLowerCase();

  const active = useMemo<Category | null>(
    () => cats.find((c) => c.id === cat) ?? null,
    [cat],
  );
  const next = useMemo(() => {
    if (!active) return null;
    return cats[(cats.indexOf(active) + 1) % cats.length];
  }, [active]);

  const results = useMemo(() => {
    if (!q) return [];
    const out: {
      key: string;
      n: string;
      d: string;
      catLabel: string;
      priceLabel: string;
      meta: Omit<SelectionEntry, 'q'>;
    }[] = [];
    for (const c of cats) {
      for (const g of c.groups) {
        for (const it of g.items) {
          const hay = `${it[0]} ${it[1] || ''} ${ti(lang, it[0])} ${td(lang, it[1] || '')}`.toLowerCase();
          if (!hay.includes(q)) continue;
          out.push({
            key: `${c.id}::${it[0]}`,
            n: ti(lang, it[0]),
            d: td(lang, it[1]) || '',
            catLabel: tc(lang, c.nl),
            priceLabel: money(num(it[2])),
            meta: { n: ti(lang, it[0]), p: it[2], catLabel: tc(lang, c.nl) },
          });
        }
      }
    }
    return out;
  }, [q, lang]);

  const { selItems, total, count } = useMemo(() => {
    let total = 0;
    let count = 0;
    const selItems = Object.keys(sel).map((k) => {
      const s = sel[k];
      const line = num(s.p) * s.q;
      total += line;
      count += s.q;
      return { key: k, ...s, lineLabel: money(line) };
    });
    return { selItems, total, count };
  }, [sel]);

  const totalItems = useMemo(() => cats.reduce((n, c) => n + countItems(c), 0), []);
  const feature = cats[0];
  const hasSel = count > 0;

  const goNext = useCallback(() => {
    setCat(next ? next.id : null);
    window.scrollTo(0, 0);
  }, [next]);

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(900px 420px at 50% -6%,rgba(179,18,28,.09),transparent 62%),var(--paper)',
        paddingBottom: 0,
      }}
    >
      <div style={{ maxWidth: 430, margin: '0 auto', position: 'relative' }}>
        <header
          style={{
            position: 'sticky', top: 0, zIndex: 40, display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', gap: 12, padding: '13px 18px', background: '#0A0A0B',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/uploads/The-Adress-logo-wit.png"
            alt="The Address"
            style={{ height: 36, width: 'auto', display: 'block' }}
          />
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div
              style={{
                display: 'flex', alignItems: 'center', gap: 1, padding: 2, borderRadius: 99,
                border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.06)',
              }}
            >
              {(['nl', 'en'] as Lang[]).map((code) =>
                lang === code ? (
                  <span
                    key={code}
                    style={{
                      padding: '6px 9px', borderRadius: 99, background: 'var(--accent)', color: '#fff',
                      fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 9.5, letterSpacing: '.14em',
                    }}
                  >
                    {code.toUpperCase()}
                  </span>
                ) : (
                  <button
                    key={code}
                    className="langBtn"
                    onClick={() => setLang(code)}
                    style={{
                      border: 0, background: 'transparent', padding: '6px 9px', borderRadius: 99,
                      color: 'rgba(255,255,255,.65)', fontFamily: 'Oswald,sans-serif', fontWeight: 500,
                      fontSize: 9.5, letterSpacing: '.14em', cursor: 'pointer',
                    }}
                  >
                    {code.toUpperCase()}
                  </button>
                ),
              )}
            </div>
            <a
              className="bookBtn"
              href="https://adresrestaurant.nl/reserveer-een-tafel/"
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 10.5, letterSpacing: '.18em',
                textTransform: 'uppercase', color: '#fff', background: 'var(--accent)', padding: '10px 14px',
                borderRadius: 99, boxShadow: '0 10px 20px -12px rgba(179,18,28,.9)',
              }}
            >
              {t.book}
            </a>
          </div>
        </header>

        <section style={{ position: 'relative', margin: 0, overflow: 'hidden', isolation: 'isolate' }}>
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            <video
              ref={heroVideo}
              src="/uploads/Restaurant_menu_video_montage_202608010124.mp4"
              autoPlay
              loop
              muted
              playsInline
              poster="https://adresrestaurant.nl/wp-content/uploads/2023/12/the-address-slotermeerlaan-amsterdam.jpg"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div
            style={{
              position: 'absolute', inset: 0,
              background:
                'linear-gradient(180deg,rgba(23,17,15,.28) 0%,rgba(23,17,15,.42) 45%,rgba(23,17,15,.9) 100%)',
            }}
          />
          <div style={{ position: 'relative', padding: '62px 22px 24px' }}>
            <div
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 9, background: 'var(--accent)',
                padding: '8px 13px', borderRadius: 3, marginBottom: 16,
              }}
            >
              <span
                style={{
                  width: 6, height: 6, borderRadius: 99, background: '#fff',
                  animation: 'emberPulse 2.4s ease-in-out infinite',
                }}
              />
              <span
                style={{
                  fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 9.5, letterSpacing: '.26em',
                  textTransform: 'uppercase', color: '#fff',
                }}
              >
                Amsterdam · Slotermeerlaan 111
              </span>
            </div>
            <h1
              style={{
                margin: 0, fontFamily: 'Anton,Impact,sans-serif', fontWeight: 400, fontSize: 46, lineHeight: 1,
                letterSpacing: '.01em', textTransform: 'uppercase', color: '#FFFDF9',
                textShadow: '0 2px 24px rgba(0,0,0,.4)',
              }}
            >
              {t.heroLine1}
              <br />
              {t.heroLine2}
            </h1>
            <p
              style={{
                margin: '14px 0 0', maxWidth: '33ch', fontSize: 14.5, lineHeight: 1.55,
                color: 'rgba(255,253,249,.82)',
              }}
            >
              {t.heroBody}
            </p>
          </div>
        </section>

        <div style={{ margin: '16px 14px 0' }}>
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '13px 16px', borderRadius: 14,
              background: 'var(--card)', border: '1px solid var(--line)',
              boxShadow: '0 8px 18px -16px rgba(23,17,15,.5)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B3121C" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4.2-4.2" />
            </svg>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.search}
              aria-label={t.search}
              style={{
                flex: 1, minWidth: 0, background: 'transparent', border: 0, outline: 'none',
                color: 'var(--ink)', fontSize: 15,
              }}
            />
            {q.length > 0 && (
              <button
                onClick={() => setQuery('')}
                aria-label={t.clear}
                style={{
                  border: 0, background: 'rgba(23,17,15,.07)', borderRadius: 99, width: 22, height: 22,
                  lineHeight: 1, cursor: 'pointer', fontSize: 13, color: 'var(--muted)',
                }}
              >
                ×
              </button>
            )}
          </div>
        </div>

        {q.length > 0 && (
          <section style={{ padding: '18px 14px 0', animation: 'fadeIn .3s both' }}>
            <p
              style={{
                margin: '0 0 10px', fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 10.5,
                letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--muted)',
              }}
            >
              {results.length
                ? `${results.length} ${t.resultsFor} “${query.trim()}”`
                : t.noResults}
            </p>
            {results.length > 0 && (
              <div
                style={{
                  borderRadius: 16, background: 'var(--card)', border: '1px solid var(--line)',
                  padding: '6px 16px',
                }}
              >
                {results.map((item, i) => (
                  <div
                    key={`${item.key}-${i}`}
                    className="resultRow"
                    style={{
                      display: 'flex', gap: 14, alignItems: 'flex-start', padding: '14px 12px',
                      margin: '0 -12px', borderRadius: 12, boxShadow: 'inset 0 -1px 0 var(--line)',
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 9.5,
                          letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--accent)',
                          marginBottom: 5,
                        }}
                      >
                        {item.catLabel}
                      </div>
                      <div
                        style={{
                          fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 16,
                          letterSpacing: '.01em', textTransform: 'uppercase', lineHeight: 1.15,
                        }}
                      >
                        {item.n}
                      </div>
                      {item.d && (
                        <p
                          style={{
                            margin: '5px 0 0', fontSize: 13, lineHeight: 1.45, color: 'var(--muted)',
                            textWrap: 'pretty',
                          }}
                        >
                          {item.d}
                        </p>
                      )}
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div
                        style={{
                          fontFamily: 'Oswald,sans-serif', fontWeight: 700, fontSize: 17,
                          color: 'var(--accent)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {item.priceLabel}
                      </div>
                      <button
                        className="pickBtn"
                        onClick={() => add(item.key, item.meta)}
                        style={{
                          marginTop: 8, border: '1px solid rgba(179,18,28,.4)', background: 'transparent',
                          color: 'var(--accent)', borderRadius: 99, padding: '6px 11px',
                          fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 9.5,
                          letterSpacing: '.16em', textTransform: 'uppercase', cursor: 'pointer',
                        }}
                      >
                        {t.pick}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {q.length === 0 && (
          <section style={{ padding: '22px 14px 0' }}>
            <div
              style={{
                display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12,
              }}
            >
              <h2
                style={{
                  margin: 0, fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 12,
                  letterSpacing: '.28em', textTransform: 'uppercase', color: 'var(--ink)',
                }}
              >
                {t.theMenu}
              </h2>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                {totalItems} {t.dishesDrinks}
              </span>
            </div>

            <button
              className="featureCard"
              onClick={() => setCat(feature.id)}
              style={{
                position: 'relative', display: 'block', width: '100%', border: 0, padding: 0,
                borderRadius: 20, overflow: 'hidden', cursor: 'pointer', textAlign: 'left',
                background: 'var(--card)', aspectRatio: '16/10',
                boxShadow: '0 20px 38px -30px rgba(23,17,15,.7)',
                animation: 'fadeUp .6s cubic-bezier(.2,.7,.2,1) both',
              }}
            >
              <span
                className="featureImg"
                style={{
                  position: 'absolute', inset: 0, backgroundImage: `url('${feature.img}')`,
                  backgroundSize: 'cover', backgroundPosition: 'center',
                }}
              />
              <span
                style={{
                  position: 'absolute', inset: 0,
                  background:
                    'linear-gradient(0deg,rgba(23,17,15,.92) 6%,rgba(23,17,15,.22) 62%,rgba(23,17,15,.35) 100%)',
                }}
              />
              <span
                style={{
                  position: 'absolute', top: 14, left: 14, display: 'inline-flex', padding: '8px 12px',
                  borderRadius: 3, background: 'var(--accent)', color: '#fff',
                  fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 9, letterSpacing: '.24em',
                  textTransform: 'uppercase',
                }}
              >
                {t.specialty}
              </span>
              <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 18, display: 'block' }}>
                <span
                  style={{
                    display: 'block', fontFamily: 'Oswald,sans-serif', fontWeight: 700, fontSize: 31,
                    lineHeight: 1, textTransform: 'uppercase', color: '#FFFDF9',
                  }}
                >
                  {tc(lang, feature.nl)}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 9 }}>
                  <span
                    style={{
                      fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 9.5, letterSpacing: '.2em',
                      textTransform: 'uppercase', color: 'rgba(255,253,249,.78)',
                    }}
                  >
                    {feature.tr}
                  </span>
                  <span
                    style={{
                      fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 9.5,
                      letterSpacing: '.14em', textTransform: 'uppercase', color: '#FF9F9F',
                    }}
                  >
                    {countItems(feature)} {t.items}
                  </span>
                </span>
              </span>
            </button>

            <div
              style={{
                display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: 12, marginTop: 12,
              }}
            >
              {cats.slice(1).map((c) => {
                const n = countItems(c);
                return (
                  <button
                    key={c.id}
                    className="catCard"
                    onClick={() => setCat(c.id)}
                    style={{
                      position: 'relative', display: 'flex', flexDirection: 'column', width: '100%',
                      border: '1px solid var(--line)', padding: 0, borderRadius: 16, overflow: 'hidden',
                      cursor: 'pointer', textAlign: 'left', background: 'var(--card)',
                      boxShadow: '0 14px 26px -24px rgba(23,17,15,.6)',
                      animation: 'fadeUp .55s cubic-bezier(.2,.7,.2,1) both',
                    }}
                  >
                    <span
                      style={{
                        position: 'relative', display: 'block', width: '100%', aspectRatio: '4/3',
                        overflow: 'hidden', background: '#F2E7DA',
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute', inset: 0,
                          background:
                            'radial-gradient(120% 90% at 78% 8%,rgba(179,18,28,.18),transparent 62%),repeating-linear-gradient(118deg,rgba(23,17,15,.05) 0 1px,transparent 1px 9px)',
                        }}
                      />
                      {c.ghost && (
                        <span
                          style={{
                            position: 'absolute', right: 4, bottom: -18, fontFamily: 'Oswald,sans-serif',
                            fontWeight: 700, fontSize: 74, lineHeight: 1, color: 'rgba(179,18,28,.13)',
                          }}
                        >
                          {c.ghost}
                        </span>
                      )}
                      <span
                        className="catImg"
                        style={{
                          position: 'absolute', inset: 0, backgroundImage: `url("${c.img}")`,
                          backgroundSize: 'cover', backgroundPosition: 'center',
                        }}
                      />
                    </span>
                    <span style={{ display: 'block', padding: '12px 13px 13px' }}>
                      <span
                        style={{
                          display: 'block', fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 8.5,
                          letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--accent)',
                          marginBottom: 5,
                        }}
                      >
                        {c.tr}
                      </span>
                      <span
                        style={{
                          display: 'block', fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 17,
                          lineHeight: 1.08, textTransform: 'uppercase', color: 'var(--ink)',
                        }}
                      >
                        {tc(lang, c.nl)}
                      </span>
                      <span
                        style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          marginTop: 9, paddingTop: 9, borderTop: '1px solid var(--line)',
                        }}
                      >
                        <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>
                          {n} {n === 1 ? t.item : t.items}
                        </span>
                        <span
                          style={{
                            fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 13,
                            color: 'var(--accent)',
                          }}
                        >
                          →
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                marginTop: 30, position: 'relative', overflow: 'hidden', borderRadius: 14,
                background: '#0A0A0B', boxShadow: '0 18px 34px -26px rgba(23,17,15,.9)',
              }}
            >
              <div style={{ background: '#FFFFFF', padding: '9px 17px' }}>
                <p
                  style={{
                    margin: 0, fontFamily: 'Oswald,sans-serif', fontWeight: 700, fontSize: 13.5,
                    letterSpacing: '.14em', textTransform: 'uppercase', color: '#0A0A0B',
                  }}
                >
                  {t.houseTapasTitle}
                </p>
              </div>
              <div style={{ position: 'relative', padding: '14px 17px 15px' }}>
                <span
                  style={{
                    position: 'absolute', top: 0, bottom: 0, width: 70,
                    background: 'linear-gradient(90deg,transparent,rgba(255,255,255,.09),transparent)',
                    animation: 'sweep 5s linear infinite',
                  }}
                />
                <p style={{ margin: 0, position: 'relative', fontSize: 13, lineHeight: 1.55, color: '#FFFFFF' }}>
                  {t.houseTapasBody}
                </p>
              </div>
            </div>
          </section>
        )}

        <footer
          style={{
            margin: '34px 14px 14px', borderRadius: 20, background: '#0A0A0B', padding: '24px 22px 22px',
          }}
        >
          <div
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 18,
              flexWrap: 'wrap',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/uploads/The-Adress-logo-wit.png"
              alt="The Address"
              style={{ height: 40, width: 'auto', display: 'block', flex: 'none' }}
            />
            <p
              style={{
                margin: 0, flex: 1, minWidth: 190, fontSize: 13, lineHeight: 1.7,
                color: 'rgba(255,255,255,.72)', textAlign: 'right',
              }}
            >
              Slotermeerlaan 111, 1063 JN Amsterdam
              <br />
              {t.hours}
              <br />
              <a href="tel:0207231962" style={{ color: '#fff' }}>020 723 1962</a>
              {' · '}
              <a href="mailto:info@adresrestaurant.nl" style={{ color: '#fff' }}>info@adresrestaurant.nl</a>
            </p>
          </div>
          <div
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
              marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,.14)',
            }}
          >
            <div style={{ display: 'flex', gap: 9 }}>
              <a
                className="socialBtn"
                href="https://www.instagram.com/theaddressrestaurant/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                style={socialStyle}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                className="socialBtn"
                href="https://adresrestaurant.nl/"
                target="_blank"
                rel="noreferrer"
                aria-label="Website"
                style={socialStyle}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.6 2.9 2.6 15.1 0 18M12 3c-2.6 2.9-2.6 15.1 0 18" />
                </svg>
              </a>
              <a className="socialBtn" href="tel:0207231962" aria-label="Bel" style={socialStyle}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                  <path d="M6.2 3.5h3l1.4 3.6-2 1.4a12 12 0 0 0 5.4 5.4l1.4-2 3.6 1.4v3a1.9 1.9 0 0 1-2.1 1.9A15.6 15.6 0 0 1 4.3 5.6 1.9 1.9 0 0 1 6.2 3.5Z" />
                </svg>
              </a>
            </div>
            <a
              className="reserveBtn"
              href="https://adresrestaurant.nl/reserveer-een-tafel/"
              target="_blank"
              rel="noreferrer"
              style={{
                fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 10, letterSpacing: '.2em',
                textTransform: 'uppercase', color: '#fff', background: 'var(--accent)', padding: '0 18px',
                minHeight: 44, display: 'flex', alignItems: 'center', borderRadius: 99,
              }}
            >
              {t.reserve}
            </a>
          </div>
          <p style={{ margin: '16px 0 0', fontSize: 11, color: 'rgba(255,255,255,.38)' }}>{t.priceNote}</p>
        </footer>

        {hasSel && <div style={{ height: 78 }} />}
      </div>

      {active && (
        <CategoryPanel
          cat={active}
          lang={lang}
          sel={sel}
          onAdd={add}
          onDec={dec}
          onClose={() => setCat(null)}
          onNext={goNext}
          nextLabel={next ? tc(lang, next.nl) : ''}
        />
      )}

      {hasSel && (
        <div
          style={{
            position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 70, padding: '12px 14px 18px',
            background: 'linear-gradient(0deg,var(--paper) 42%,rgba(251,246,239,0))',
            animation: 'sheetUp .35s cubic-bezier(.2,.7,.2,1) both',
          }}
        >
          <button
            className="selBar"
            onClick={() => setSelOpen((v) => !v)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
              width: '100%', maxWidth: 402, margin: '0 auto', padding: '14px 16px', borderRadius: 16,
              border: 0, background: 'var(--accent)', color: '#fff', cursor: 'pointer',
              boxShadow: '0 22px 38px -20px rgba(179,18,28,.85)',
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
              <span
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 26,
                  padding: '0 7px', borderRadius: 99, background: 'rgba(0,0,0,.2)',
                  fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 13,
                }}
              >
                {count}
              </span>
              <span
                style={{
                  fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 15, letterSpacing: '.08em',
                  textTransform: 'uppercase',
                }}
              >
                {t.mySelection}
              </span>
            </span>
            <span
              style={{
                display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'Oswald,sans-serif',
                fontWeight: 600, fontSize: 16, fontVariantNumeric: 'tabular-nums',
              }}
            >
              {money(total)}
              <span style={{ fontSize: 12, opacity: .85 }}>{selOpen ? '▾' : '▴'}</span>
            </span>
          </button>
        </div>
      )}

      {selOpen && hasSel && (
        <SelectionSheet
          items={selItems}
          total={total}
          lang={lang}
          onAdd={add}
          onDec={dec}
          onClose={() => setSelOpen(false)}
          onClear={() => {
            setSel({});
            setSelOpen(false);
          }}
        />
      )}
    </div>
  );
}

const socialStyle: React.CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44,
  borderRadius: 99, border: '1px solid rgba(255,255,255,.2)', color: '#fff',
};
