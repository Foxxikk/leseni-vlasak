"use client";

import { useState } from "react";

// Obrázek s elegantním fallbackem (gradient), pokud se nenačte.
export default function Img({ src, alt = "", className = "" }) {
  const [ok, setOk] = useState(true);
  if (!ok) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-gradient-to-br from-brand to-brand-dark`}
        aria-label={alt}
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setOk(false)}
      className={className}
    />
  );
}
