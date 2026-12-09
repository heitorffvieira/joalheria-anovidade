import Emblem from './Emblem.jsx';

const files = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});

const byName = Object.fromEntries(Object.entries(files).map(([path, url]) => [
  path.split('/').pop().replace(/\.[^.]+$/, ''),
  url,
]));

export const hasImage = (name) => Boolean(byName[name]);

export default function Photo({ name, alt = '', fallback, className = '', priority = false, parallax }) {
  const src = byName[name] || byName[fallback];
  if (!src) {
    return (
      <div className={`photo photo--empty ${className}`} aria-hidden="true">
        <Emblem className="photo-mark" thread={false} />
      </div>
    );
  }
  return (
    <img className={`photo ${className}`} src={src} alt={byName[name] ? alt : ''}
      loading={priority ? 'eager' : 'lazy'} fetchpriority={priority ? 'high' : undefined}
      decoding="async" data-parallax={parallax} />
  );
}
