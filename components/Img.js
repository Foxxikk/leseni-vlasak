"use client";

import { useState } from "react";

// Vygeneruje responzivní srcset pro Unsplash URL (mobil stáhne menší obrázek).
function buildSrcSet(src) {
  if (!src || !/w=\d+/.test(src)) return undefined;
  return [320, 480, 640, 768, 1024, 1280, 1600]
    .map((w) => `${src.replace(/w=\d+/, "w=" + w)} ${w}w`)
    .join(", ");
}

// Obrázek s responzivním srcsetem a elegantním fallbackem (gradient).
export default function Img({
  src,
  alt = "",
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}) {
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
      srcSet={buildSrcSet(src)}
      sizes={sizes}
      alt={alt}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      onError={() => setOk(false)}
      className={className}
    />
  );
}
