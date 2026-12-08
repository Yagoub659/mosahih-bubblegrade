'use client';
import { OPTIONS } from '@/lib/tests';

/** The answer key drawn like the printed sheet: three columns, questions run down each column. */
export default function KeyEditor({ value, onChange }: { value: string[]; onChange: (next: string[]) => void }) {
  const n = value.length;
  const rows = Math.ceil(n / 3);

  function set(q: number, letter: string) {
    const next = value.slice();
    next[q] = next[q] === letter ? '' : letter;        // tapping the same bubble again clears it
    onChange(next);
  }
  function focusRow(q: number) {
    (document.querySelector(`[data-q="${q}"] button`) as HTMLButtonElement | null)?.focus();
  }
  function onKey(e: React.KeyboardEvent, q: number) {
    const k = e.key.toUpperCase();
    if ((OPTIONS as readonly string[]).includes(k) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const next = value.slice(); next[q] = k; onChange(next);
      if (q + 1 < n) focusRow(q + 1);
    } else if (e.key === 'ArrowDown' && q + 1 < n) { e.preventDefault(); focusRow(q + 1); }
    else if (e.key === 'ArrowUp' && q > 0) { e.preventDefault(); focusRow(q - 1); }
  }

  const cols = [0, 1, 2].map((c) => Array.from({ length: rows }, (_, r) => c * rows + r).filter((q) => q < n));
  return (
    <div className="keygrid">
      {cols.map((qs, c) => (
        <div className="keycol" key={c}>
          {qs.map((q) => (
            <div className={`keyrow ${value[q] ? '' : 'unset'}`} key={q} data-q={q} onKeyDown={(e) => onKey(e, q)} role="group" aria-label={`${q + 1}`}>
              <span className="keynum">{q + 1}</span>
              {OPTIONS.map((o) => (
                <button type="button" key={o} className="bubble" aria-pressed={value[q] === o} aria-label={`${q + 1} ${o}`} onClick={() => set(q, o)}>{o}</button>
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
