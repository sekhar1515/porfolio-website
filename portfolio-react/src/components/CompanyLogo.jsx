import { useState } from 'react';
import { logoManifest } from '../data/logoManifest';

/**
 * Company logo on a white rounded tile (wordmarks need a light ground).
 * Falls back to coloured initials if the file is missing.
 *   size – tile height in px; width is 1.7× so wordmarks stay readable
 */
export default function CompanyLogo({ id, name, initials, color = '#86868b', size = 48, className = '' }) {
  const [failed, setFailed] = useState(false);
  const file = logoManifest[id];
  const src = file ? `${import.meta.env.BASE_URL}${file.replace(/^\//, '')}` : null;
  const width = Math.round(size * 1.7);
  const radius = Math.round(size * 0.24);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${name} logo`}
        className={`flex-shrink-0 grid place-items-center font-display font-bold ${className}`}
        style={{ width, height: size, borderRadius: radius, background: `${color}1f`, border: `1px solid ${color}40`, color, fontSize: Math.round(size * 0.34) }}
      >
        {initials || name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <div
      className={`flex-shrink-0 flex items-center justify-center overflow-hidden bg-white ${className}`}
      style={{ width, height: size, borderRadius: radius, padding: Math.round(size * 0.16), boxShadow: '0 4px 18px rgba(0,0,0,0.35)' }}
    >
      <img
        src={src}
        alt={`${name} logo`}
        loading="lazy"
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
