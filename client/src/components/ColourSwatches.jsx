import { colourHex } from '../data/garments.js';

/** Small row of colour dots used on product cards. */
export function ColourDots({ colors = [], size = 11 }) {
  if (!colors.length) return null;
  return (
    <span className="inline-flex items-center gap-1.5" title={colors.join(' · ')} aria-label={`Available in ${colors.join(', ')}`}>
      {colors.map((name) => (
        <span
          key={name}
          className="inline-block rounded-full border border-ink/20"
          style={{ width: size, height: size, background: colourHex(name) }}
        />
      ))}
    </span>
  );
}

/** Swatch picker for the three colour ways a piece comes in. */
export function ColourPicker({ colors = [], value, onChange, compact = false }) {
  if (!colors.length) return null;
  return (
    <div role="radiogroup" aria-label="Colour" className="flex flex-wrap gap-2">
      {colors.map((name) => {
        const active = value === name;
        return (
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(name)}
            className={`inline-flex items-center gap-2 rounded-full border transition ${
              compact ? 'h-9 pl-2 pr-3 text-xs' : 'h-11 pl-2.5 pr-4 text-sm'
            } ${
              active ? 'border-navy bg-navy text-cream' : 'border-navy/20 text-navy/70 hover:border-navy'
            }`}
          >
            <span
              className="inline-block flex-none rounded-full border border-black/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.22)]"
              style={{
                width: compact ? 18 : 22,
                height: compact ? 18 : 22,
                background: colourHex(name),
              }}
              aria-hidden="true"
            />
            {name}
          </button>
        );
      })}
    </div>
  );
}
