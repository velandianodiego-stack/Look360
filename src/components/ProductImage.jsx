import { useState } from 'react';
import { Shirt } from 'lucide-react';

export default function ProductImage({ src, alt, size, contain = true }) {
  const [fallo, setFallo] = useState(!src);
  if (fallo) return <div className="img-fallback" style={size ? { width: size, height: size } : undefined}><Shirt size={32} /></div>;
  return (
    <img src={src} alt={alt} loading="lazy" onError={() => setFallo(true)}
      style={{ objectFit: contain ? 'contain' : 'cover', ...(size ? { width: size, height: size } : {}) }} />
  );
}
