"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const FEATURED = [
  "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
  "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
  "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
  "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  "https://image.tmdb.org/t/p/w500/pplybKImR7LKzSVzRylK6Cl4dzm.jpg",
  "https://image.tmdb.org/t/p/w500/lFYUkUPcFXDzZzSfkiCDsvHIJxj.jpg",
  "https://image.tmdb.org/t/p/w500/7cDI6MrIi12uQxfipiNIeJPYljy.jpg",
  "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
  "https://image.tmdb.org/t/p/w500/wT9bYGpoFnJGiRaRF9DErVjZ7qo.jpg",
  "https://image.tmdb.org/t/p/w500/vuza0WqY239yBXOadKlGwJsZJFE.jpg",
  "https://image.tmdb.org/t/p/w500/le7jQ6Sc3xEUvosHXJojDMR6EnE.jpg",
  "https://image.tmdb.org/t/p/w500/xUX0sVHmukGTYLTyqmSF5hpktOU.jpg",
  "https://image.tmdb.org/t/p/w500/fAbfTCRpjHe2rprXBly55KL1dL9.jpg",
  "https://image.tmdb.org/t/p/w500/eFtJyNhv339OHknjFNq76bkxPlw.jpg",
  "https://image.tmdb.org/t/p/w500/nOi7yf4NLfFj72MsjtBGn6Thq1q.jpg",
  "https://image.tmdb.org/t/p/w500/rtGDOeG9LzoerkDGZF9dnVeLppL.jpg",
];

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Cover() {
  const [loaded, setLoaded] = useState(false);
  const [shuffled, setShuffled] = useState<string[]>([]);

  useEffect(() => {
    setShuffled(shuffleArray(FEATURED));
    setLoaded(true);
  }, []);

  if (!loaded || shuffled.length === 0) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-[var(--color-dark)]">
        <div className="reel-loader" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[var(--color-dark)]">
      {/* poster mosaic background */}
      <div className="absolute inset-0 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-0.5 opacity-30">
        {shuffled.slice(0, 24).map((src, i) => (
          <div key={i} className="overflow-hidden">
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url(${src})`,
                aspectRatio: "2/3",
                filter: "grayscale(0.6) brightness(0.5)",
              }}
            />
          </div>
        ))}
      </div>

      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(13,9,7,0.3)] via-[rgba(13,9,7,0.5)] to-[var(--color-dark)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(13,9,7,0.4)] via-transparent to-[rgba(13,9,7,0.4)]" />

      {/* radial spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[rgba(201,168,76,0.04)] blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[rgba(201,168,76,0.06)] blur-2xl pointer-events-none" />

      {/* content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        {/* top accent */}
        <div className="flex items-center justify-center gap-4 mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-[rgba(201,168,76,0.5)]" />
          <span className="text-[var(--color-gold-dim)] text-xs tracking-[0.4em] uppercase font-light">
            Since 1895
          </span>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-[rgba(201,168,76,0.5)]" />
        </div>

        {/* title */}
        <h1
          className="cinema-title text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-none mb-4 opacity-0 animate-cover-title"
          style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
        >
          Classic
          <br />
          Cinema
        </h1>

        {/* tagline */}
        <p
          className="text-[var(--color-warm-dim)] text-sm sm:text-base tracking-[0.25em] mb-10 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "1s", animationFillMode: "forwards" }}
        >
          经典电影 · 光影记忆 · 永恒珍藏
        </p>

        {/* enter button */}
        <Link
          href="/home"
          className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-sm
            border border-[rgba(201,168,76,0.4)]
            bg-[rgba(13,9,7,0.6)]
            backdrop-blur-sm
            text-[var(--color-gold)] text-sm tracking-[0.3em] uppercase
            transition-all duration-500 ease-out
            hover:border-[var(--color-gold)]
            hover:bg-[rgba(201,168,76,0.08)]
            hover:scale-105
            hover:shadow-[0_0_30px_rgba(201,168,76,0.15)]
            opacity-0 animate-fade-in-up"
          style={{ animationDelay: "1.4s", animationFillMode: "forwards" }}
        >
          {/* light sweep */}
          <span className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
            <span className="absolute top-0 left-[-100%] w-[60%] h-full bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent transition-none group-hover:left-[200%] group-hover:duration-[0.8s] group-hover:ease-in-out" />
          </span>

          <span className="text-lg leading-none">▶</span>
          <span className="relative font-medium">进入放映厅</span>
          <span className="w-5 h-px bg-[var(--color-gold-dim)] group-hover:w-8 group-hover:bg-[var(--color-gold)] transition-all duration-500" />
        </Link>

        {/* bottom flourish */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "2s", animationFillMode: "forwards" }}
        >
          <div className="gold-divider w-20" />
          <p className="text-[rgba(168,152,120,0.3)] text-[10px] tracking-[0.3em] uppercase">
            视觉设计作业 · 经典电影档案
          </p>
        </div>
      </div>
    </div>
  );
}
