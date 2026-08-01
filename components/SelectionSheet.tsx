'use client';

import { money } from '@/lib/menu';
import { ui } from '@/lib/i18n';
import type { Lang, SelectionEntry } from '@/lib/types';

interface SelRow extends SelectionEntry {
  key: string;
  lineLabel: string;
}

interface Props {
  items: SelRow[];
  total: number;
  lang: Lang;
  onAdd: (key: string, meta: Omit<SelectionEntry, 'q'>) => void;
  onDec: (key: string) => void;
  onClose: () => void;
  onClear: () => void;
}

export default function SelectionSheet({
  items, total, lang, onAdd, onDec, onClose, onClear,
}: Props) {
  const t = ui[lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.mySelection}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 80, background: 'rgba(23,17,15,.42)',
        backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'flex-end',
        justifyContent: 'center', animation: 'fadeIn .25s both',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 430, maxHeight: '86vh', overflowY: 'auto', background: 'var(--card)',
          borderRadius: '24px 24px 0 0', padding: '20px 18px 30px',
          animation: 'sheetUp .4s cubic-bezier(.2,.7,.2,1) both',
          boxShadow: '0 -20px 50px -30px rgba(23,17,15,.6)',
        }}
      >
        <div
          style={{
            display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12,
            marginBottom: 16,
          }}
        >
          <div>
            <h3
              style={{
                margin: 0, fontFamily: 'Oswald,sans-serif', fontWeight: 700, fontSize: 23,
                textTransform: 'uppercase', letterSpacing: '.02em',
              }}
            >
              {t.mySelection}
            </h3>
            <p style={{ margin: '6px 0 0', fontSize: 12.5, color: 'var(--muted)' }}>{t.selectionHint}</p>
          </div>
          <button
            className="closeBtn"
            onClick={onClose}
            aria-label={t.keepChoosing}
            style={{
              border: '1px solid var(--line)', background: 'transparent', color: 'var(--ink)',
              borderRadius: 99, width: 32, height: 32, fontSize: 16, lineHeight: 1, cursor: 'pointer',
              flex: 'none',
            }}
          >
            ×
          </button>
        </div>

        {items.map((s) => (
          <div
            key={s.key}
            style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0',
              borderBottom: '1px solid var(--line)',
            }}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 9, letterSpacing: '.2em',
                  textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 5,
                }}
              >
                {s.catLabel}
              </div>
              <div
                style={{
                  fontFamily: 'Oswald,sans-serif', fontWeight: 600, fontSize: 15, letterSpacing: '.01em',
                  textTransform: 'uppercase',
                }}
              >
                {s.n}
              </div>
            </div>
            <span
              style={{
                display: 'flex', alignItems: 'center', gap: 2, borderRadius: 99,
                border: '1px solid var(--line)', padding: 3,
              }}
            >
              <button onClick={() => onDec(s.key)} aria-label="−" style={stepBtn}>−</button>
              <span
                style={{
                  minWidth: 18, textAlign: 'center', fontFamily: 'Oswald,sans-serif', fontWeight: 600,
                  fontSize: 13,
                }}
              >
                {s.q}
              </span>
              <button
                onClick={() => onAdd(s.key, { n: s.n, p: s.p, catLabel: s.catLabel })}
                aria-label="+"
                style={stepBtn}
              >
                +
              </button>
            </span>
            <span
              style={{
                minWidth: 64, textAlign: 'right', fontFamily: 'Oswald,sans-serif', fontWeight: 700,
                fontSize: 15, color: 'var(--accent)', fontVariantNumeric: 'tabular-nums',
              }}
            >
              {s.lineLabel}
            </span>
          </div>
        ))}

        <div
          style={{
            display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 18,
            paddingTop: 14, borderTop: '2px solid var(--accent)',
          }}
        >
          <span
            style={{
              fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 10.5, letterSpacing: '.24em',
              textTransform: 'uppercase', color: 'var(--muted)',
            }}
          >
            {t.totalLabel}
          </span>
          <span
            style={{
              fontFamily: 'Oswald,sans-serif', fontWeight: 700, fontSize: 26, color: 'var(--accent)',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {money(total)}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button
            className="clearBtn"
            onClick={onClear}
            style={{
              flex: 'none', padding: '14px 16px', borderRadius: 12, border: '1px solid var(--line)',
              background: 'transparent', color: 'var(--muted)', fontFamily: 'Oswald,sans-serif',
              fontWeight: 500, fontSize: 10.5, letterSpacing: '.2em', textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            {t.clear}
          </button>
          <button
            className="keepBtn"
            onClick={onClose}
            style={{
              flex: 1, padding: '14px 16px', borderRadius: 12, border: 0, background: 'var(--accent)',
              color: '#fff', fontFamily: 'Oswald,sans-serif', fontWeight: 500, fontSize: 10.5,
              letterSpacing: '.2em', textTransform: 'uppercase', cursor: 'pointer',
            }}
          >
            {t.keepChoosing}
          </button>
        </div>

        <p style={{ margin: '14px 0 0', fontSize: 11.5, lineHeight: 1.5, color: 'rgba(23,17,15,.4)' }}>
          {t.selectionNote}
        </p>
      </div>
    </div>
  );
}

const stepBtn: React.CSSProperties = {
  width: 24, height: 24, border: 0, background: 'transparent', color: 'var(--ink)',
  borderRadius: 99, fontSize: 14, lineHeight: 1, cursor: 'pointer',
};
