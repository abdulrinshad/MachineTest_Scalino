import { useEffect, useState } from 'react';
import { resolveImageUrl } from '../../utils/resolveImageUrl';

export default function Avatar({
  name = '',
  path = '',
  fallbackText = 'SC',
  imgClassName = 'table-thumb',
  fallbackClassName = 'table-thumb-fallback',
  alt,
}) {
  const url = resolveImageUrl(path);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [url]);

  const initials = (name || fallbackText)
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  if (url && !imageError) {
    return (
      <img
        src={url}
        alt={alt || name || 'Avatar'}
        className={imgClassName}
        loading="lazy"
        onError={() => setImageError(true)}
      />
    );
  }

  return (
    <span className={fallbackClassName} aria-hidden="true">
      {initials || fallbackText}
    </span>
  );
}
