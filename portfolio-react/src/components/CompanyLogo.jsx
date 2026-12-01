import { brandIcons } from '../data/brandIcons';
import { logoManifest } from '../data/logoManifest';

/* Companies without a vector glyph get a refined monogram tile. */
const monograms = {
  morgan_stanley: { bg: '#002B5C', text: 'MS' },
  mthree: { bg: '#FF6B35', text: 'm3' },
};

/** App-icon style company logo. */
export default function CompanyLogo({ id, name, size = 56, className = '' }) {
  const style = { width: size, height: size };
  const brand = brandIcons[id];

  if (brand) {
    return (
      <div role="img" aria-label={`${name} logo`} className={`app-icon shrink-0 grid place-items-center ${className}`} style={{ ...style, background: brand.bg }}>
        <svg viewBox="0 0 24 24" width={size * (brand.scale ?? 0.56)} height={size * (brand.scale ?? 0.56)} fill={brand.fg} aria-hidden>
          {brand.paths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
      </div>
    );
  }

  const raster = logoManifest[id];
  if (raster) {
    const cover = raster.fit === 'cover';
    return (
      <div className={`app-icon shrink-0 overflow-hidden grid place-items-center ${className}`} style={{ ...style, background: raster.bg ?? '#fff' }}>
        <img
          src={`${import.meta.env.BASE_URL}${raster.src.replace(/^\//, '')}`}
          alt={`${name} logo`}
          loading="lazy"
          draggable={false}
          className={cover ? 'w-full h-full object-cover' : 'object-contain'}
          style={cover ? undefined : { width: `${raster.scale ?? 70}%`, height: `${raster.scale ?? 70}%` }}
        />
      </div>
    );
  }

  const m = monograms[id] ?? { bg: '#1d1d1f', text: name.slice(0, 2) };
  return (
    <div role="img" aria-label={`${name} logo`} className={`app-icon shrink-0 grid place-items-center text-white font-semibold tracking-[-0.03em] ${className}`} style={{ ...style, background: m.bg, fontSize: size * 0.36 }}>
      {m.text}
    </div>
  );
}
