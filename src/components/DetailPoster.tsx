"use client";

import { useState } from "react";

interface DetailPosterProps {
  src: string;
  alt: string;
}

export default function DetailPoster({ src, alt }: DetailPosterProps) {
  const [error, setError] = useState(false);

  if (error) return null;

  return (
    <div className="relative w-full h-64 sm:h-80 overflow-hidden">
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-top"
        onError={() => setError(true)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-dark-card)] via-[rgba(26,18,16,0.6)] to-transparent" />
    </div>
  );
}
