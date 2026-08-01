'use client';

import { useMemo } from 'react';
import { money, num } from '@/lib/menu';
import { tc, td, ti, ui } from '@/lib/i18n';
import type { Category, Lang, Selection, SelectionEntry } from '@/lib/types';

interface Props {
  cat: Category;
  lang: Lang;
  sel: Selection;
  onAdd: (key: string, meta: Omit<SelectionEntry, 'q'>) => void;
  onDec: (key: string) => void;
  onClose: () => void;
  onNext: () => void;
  nextLabel: string;
}

export default function CategoryPanel({
  cat, lang, sel, onAdd, onDec, onClose, onNext, nextLabel,
}: Props) {
  const t = ui[lang];

  const { countLabel, rangeLabel } = useMemo(() => {
    const all = cat.groups.flatMap((g) => g.items);
    const nums = all.map((it) => num(it[2])).filter((n) => n > 0 && n < 100);
    return {
      countLabel: `${all.length} ${t.items}`,
      rangeLabel: nums.length
        ? `${money(Math.min(...nums))} — ${money(Math.max(...nums))}`
        : '',
    };
  }, [cat, t.items]);

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 60, background: 'var(--paper)', overflowY: 'auto',
        animation: 'panelIn .4s cubic-bezier(.2,.7,.2,1) both',
      }}
    >
      <div style={{ maxWidth: 430, margin: '0 auto', paddingBottom: 140, position: 'relative' }}>
        <div style={{ position: 'relative', height: 168, overflow: 'hidden' }}>
          <span style={{ position: 'absolute', inset: 0, background: '#F2E7DA' }} />
          <span
            style={{
              position: 'absolute', inset: 0, backgroundImage: `url("${cat.img}")`,
              backgroundSize: 'cover', backgroundPosition: 'center',
              animation: 'kenburns 24s ease-in-out infinite alternate',
            }}
          />
          <span
            style={{
              position: 'absolute', inset: 0,
              background:
                'radial-gradient(120% 100% at 72% 0%,rgba(179,18,28,.2),transparent 62%),repeating-linear-gradient(118deg,rgba(23,17,15,.05) 0 1px,transparent 1px 9px)',
            }}
          />
          <span
            style={{
              position: 'absolute', inset: 0,
              background:
                'linear-gradient(0deg,var(--paper) 3%,rgba(251,246,239,.55) 55%,rgba(251,246,239,.12))',
            }}
          />
        </div>

        <div
          style={{
            position: 'sticky', top: 0, zIndex: 20, display: 'flex', alignItems: 'center', gap: 12,
            padding: '11px 16px', marginTop: -56,
            background:
              'linear-gradient(180deg,rgba(251,246,239,.96),rgba(251,246,239,.7) 78%,rgba(251,246,239,0))',
            backdropFilter: 'blur(10px)',
          }}
        >
          <button
            className="backBtn"
            onClick={onClose}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, border: 0, background: 'var(--accent)',
              color: '#fff', borderRadius: 99, padding: '10px 15px', fontFamily: 'Oswald,sans-serif',
              fontWeight: 500, fontSize: 10, letterSpacing: '.2em', textTransform: 'uppercase',
              cursor: 'pointer', boxShadow: '0 10px 20px -12px rgba(179,18,28,.9)',
            }}
          >
            ← {t.back}
          </button>
          <span
            style={{
              fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 10, letterSpacing: '.24em',
              textTransform: 'uppercase', color: 'var(--muted)',
            }}
          >
            {cat.tr}
          </span>
        </div>

        <div style={{ padding: '10px 22px 0' }}>
          <span
            style={{
              display: 'inline-block', background: 'var(--accent)', padding: '8px 15px 9px', borderRadius: 3,
            }}
          >
            <span
              style={{
                fontFamily: 'Oswald,sans-serif', fontWeight: 700, fontSize: 27, lineHeight: 1,
                letterSpacing: '.02em', textTransform: 'uppercase', color: '#FFFDF9',
              }}
            >
              {tc(lang, cat.nl)}
            </span>
          </span>
          <div style={{ height: 2, background: 'var(--accent)', margin: '16px 0 0', maxWidth: '78%' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 11 }}>
            <span
              style={{
                fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 10, letterSpacing: '.2em',
                textTransform: 'uppercase', color: 'var(--muted)',
              }}
            >
              {countLabel}
            </span>
            <span style={{ width: 4, height: 4, borderRadius: 99, background: 'rgba(179,18,28,.5)' }} />
            <span
              style={{
                fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 10, letterSpacing: '.12em',
                color: 'var(--muted)', fontVariantNumeric: 'tabular-nums',
              }}
            >
              {rangeLabel}
            </span>
          </div>
          {cat.note && (
            <p
              style={{
                margin: '14px 0 0', fontSize: 12.5, lineHeight: 1.55, color: 'var(--muted)',
                borderLeft: '2px solid var(--accent)', padding: '2px 0 2px 11px',
              }}
            >
              {td(lang, cat.note)}
            </p>
          )}
        </div>

        <div style={{ position: 'relative', padding: '14px 22px 0 40px' }}>
          <span
            style={{
              position: 'absolute', left: 14, top: 40, fontFamily: 'Oswald,sans-serif', fontWeight: 500,
              fontSize: 10, letterSpacing: '.42em', textTransform: 'uppercase',
              color: 'rgba(179,18,28,.55)', writingMode: 'vertical-rl', textOrientation: 'mixed',
            }}
          >
            {t.restaurant}
          </span>

          {cat.groups.map((g, gi) => (
            <div key={gi} style={{ marginBottom: 24 }}>
              {g.label && (
                <div
                  style={{
                    position: 'sticky', top: 56, zIndex: 6, display: 'flex', alignItems: 'center', gap: 11,
                    padding: '10px 0 8px',
                    background: 'linear-gradient(180deg,var(--paper) 66%,rgba(251,246,239,.82))',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 10, letterSpacing: '.26em',
                      textTransform: 'uppercase', color: 'var(--ink)', whiteSpace: 'nowrap',
                    }}
                  >
                    {tc(lang, g.label)}
                  </span>
                  <span
                    style={{
                      flex: 1, height: 1,
                      background: 'linear-gradient(90deg,rgba(179,18,28,.55),rgba(23,17,15,.08))',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 9.5,
                      letterSpacing: '.12em', color: 'var(--muted)', fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {g.items.length}
                  </span>
                </div>
              )}

              {g.items.map((it, ii) => {
                const key = `${cat.id}::${it[0]}`;
                const qty = sel[key]?.q ?? 0;
                const meta = { n: ti(lang, it[0]), p: it[2], catLabel: tc(lang, cat.nl) };
                const tag = it[3] ? tc(lang, it[3]) : '';
                const unit = it[4] || '';
                return (
                  <div
                    key={`${key}-${ii}`}
                    className="menuRow"
                    style={{
                      position: 'relative', display: 'flex', gap: 14, alignItems: 'flex-start',
                      padding: 'var(--pad) 12px', margin: '0 -12px', borderRadius: 13,
                      boxShadow: 'inset 0 -1px 0 var(--line)',
                    }}
                  >
                    {qty > 0 && (
                      <span
                        style={{
                          position: 'absolute', inset: 0, borderRadius: 13, background: 'rgba(179,18,28,.08)',
                          boxShadow: 'inset 3px 0 0 var(--accent)', pointerEvents: 'none',
                        }}
                      />
                    )}
                    <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
                        <span
                          style={{
                            fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 17, lineHeight: 1.12,
                            letterSpacing: '.01em', textTransform: 'uppercase', color: 'var(--ink)',
                          }}
                        >
                          {ti(lang, it[0])}
                        </span>
                        {tag && (
                          <span
                            style={{
                              flex: 'none', fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 8.5,
                              letterSpacing: '.18em', textTransform: 'uppercase', padding: '4px 7px',
                              borderRadius: 3, background: 'rgba(179,18,28,.1)',
                              border: '1px solid rgba(179,18,28,.35)', color: 'var(--accent)',
                            }}
                          >
                            {tag}
                          </span>
                        )}
                      </div>
                      {it[1] && (
                        <p
                          style={{
                            margin: '6px 0 0', fontSize: 13, lineHeight: 1.5, color: 'var(--muted)',
                            textWrap: 'pretty', maxWidth: '36ch',
                          }}
                        >
                          {td(lang, it[1])}
                        </p>
                      )}
                    </div>
                    <div
                      style={{
                        position: 'relative', display: 'flex', flexDirection: 'column',
                        alignItems: 'flex-end', gap: 9,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'Oswald,sans-serif', fontWeight: 700, fontSize: 19, lineHeight: 1,
                          color: 'var(--accent)', whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {money(num(it[2]))}
                        {unit && (
                          <span
                            style={{
                              fontFamily: 'Jost,sans-serif', fontSize: 10.5, fontWeight: 500,
                              color: 'var(--muted)',
                            }}
                          >
                            {' '}{unit}
                          </span>
                        )}
                      </span>
                      {qty === 0 ? (
                        <button
                          className="addBtn"
                          onClick={() => onAdd(key, meta)}
                          aria-label={`${t.pick} ${ti(lang, it[0])}`}
                          style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', width: 28,
                            height: 28, borderRadius: 99, border: '1px solid rgba(179,18,28,.35)',
                            background: 'transparent', color: 'var(--accent)', fontSize: 16, lineHeight: 1,
                            cursor: 'pointer',
                          }}
                        >
                          +
                        </button>
                      ) : (
                        <span
                          style={{
                            display: 'flex', alignItems: 'center', gap: 2, borderRadius: 99,
                            background: 'var(--accent)', padding: 3,
                            boxShadow: '0 10px 18px -12px rgba(179,18,28,.9)',
                          }}
                        >
                          <button onClick={() => onDec(key)} aria-label="−" style={stepBtnDark}>−</button>
                          <span
                            style={{
                              minWidth: 18, textAlign: 'center', fontFamily: 'Oswald,sans-serif',
                              fontWeight: 600, fontSize: 13, color: '#fff',
                            }}
                          >
                            {qty}
                          </span>
                          <button onClick={() => onAdd(key, meta)} aria-label="+" style={stepBtnDark}>+</button>
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          <button
            className="nextBtn"
            onClick={onNext}
            style={{
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: 12, margin: '4px 0 10px', padding: '16px 18px', borderRadius: 14,
              border: '1px solid var(--line)', background: 'var(--card)', color: 'var(--ink)',
              cursor: 'pointer', textAlign: 'left',
            }}
          >
            <span>
              <span
                style={{
                  display: 'block', fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 9.5,
                  letterSpacing: '.24em', textTransform: 'uppercase', color: 'var(--muted)',
                  marginBottom: 6,
                }}
              >
                {t.next}
              </span>
              <span
                style={{
                  display: 'block', fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 18,
                  textTransform: 'uppercase',
                }}
              >
                {nextLabel}
              </span>
            </span>
            <span
              style={{
                fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 16, color: 'var(--accent)',
              }}
            >
              →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

const stepBtnDark: React.CSSProperties = {
  width: 24, height: 24, border: 0, background: 'rgba(0,0,0,.16)', color: '#fff',
  borderRadius: 99, fontSize: 14, lineHeight: 1, cursor: 'pointer',
};
