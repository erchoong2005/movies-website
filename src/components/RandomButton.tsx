"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { Movie } from "@/lib/types";

interface RandomButtonProps {
  movies: Movie[];
}

export default function RandomButton({ movies }: RandomButtonProps) {
  const [spinning, setSpinning] = useState(false);
  const [slotTitle, setSlotTitle] = useState("");
  const router = useRouter();

  const handleRandom = useCallback(() => {
    if (spinning) return;
    setSpinning(true);

    let count = 0;
    const totalTicks = 18;
    const interval = setInterval(() => {
      const rand = Math.floor(Math.random() * movies.length);
      setSlotTitle(movies[rand].title);
      count++;
      if (count >= totalTicks) {
        clearInterval(interval);
        const finalIndex = Math.floor(Math.random() * movies.length);
        setSlotTitle(movies[finalIndex].title);
        setTimeout(() => {
          setSpinning(false);
          router.push(`/movie/${finalIndex}`);
        }, 600);
      }
    }, 80 + count * 8);
  }, [spinning, movies, router]);

  return (
    <button
      onClick={handleRandom}
      disabled={spinning}
      className="random-btn group relative overflow-hidden rounded-xl border border-[rgba(201,168,76,0.3)] bg-gradient-to-br from-[var(--color-dark-card)] to-[var(--color-dark-surface)] px-5 py-3 transition-all hover:border-[rgba(201,168,76,0.6)] hover:shadow-[0_0_20px_rgba(201,168,76,0.15)] disabled:opacity-70"
    >
      <div className="flex items-center gap-3">
        <span className={`text-2xl ${spinning ? "slot-spin" : "group-hover:animate-bounce"}`}>
          🎰
        </span>
        <div className="text-left">
          <div className="text-xs text-[var(--color-gold-dim)] tracking-[0.15em] uppercase">
            Random Pick
          </div>
          {spinning ? (
            <div className="slot-reel text-[var(--color-gold)] font-bold text-sm h-5 overflow-hidden">
              <span className="slot-title">{slotTitle}</span>
            </div>
          ) : (
            <div className="text-[var(--color-projector)] text-sm font-medium">
              随机播放电影
            </div>
          )}
        </div>
      </div>

      {spinning && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.08)] to-transparent slot-flash" />
        </div>
      )}
    </button>
  );
}
