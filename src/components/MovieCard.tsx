"use client";

import { useState } from "react";
import Link from "next/link";
import type { Movie } from "@/lib/types";
import { getPoster } from "@/lib/posters";

interface MovieCardProps {
  movie: Movie;
  index: number;
  isFavorite: boolean;
  onToggleFavorite: (index: number) => void;
}

const genreColors: Record<string, string> = {
  "剧情": "from-amber-900/40 to-amber-800/20",
  "爱情": "from-rose-900/40 to-rose-800/20",
  "喜剧": "from-yellow-900/40 to-yellow-800/20",
  "动作": "from-red-900/40 to-red-800/20",
  "科幻": "from-cyan-900/40 to-cyan-800/20",
  "动画": "from-emerald-900/40 to-emerald-800/20",
  "奇幻": "from-violet-900/40 to-violet-800/20",
  "战争": "from-stone-800/40 to-stone-700/20",
  "犯罪": "from-slate-800/40 to-slate-700/20",
  "悬疑": "from-indigo-900/40 to-indigo-800/20",
  "音乐": "from-pink-900/40 to-pink-800/20",
  "历史": "from-orange-900/40 to-orange-800/20",
  "传记": "from-teal-900/40 to-teal-800/20",
  "灾难": "from-red-950/40 to-red-900/20",
  "惊悚": "from-neutral-800/40 to-neutral-700/20",
  "冒险": "from-lime-900/40 to-lime-800/20",
  "家庭": "from-sky-900/40 to-sky-800/20",
  "歌舞": "from-fuchsia-900/40 to-fuchsia-800/20",
};

const genreIcons: Record<string, string> = {
  "剧情": "🎭",
  "爱情": "💕",
  "喜剧": "😄",
  "动作": "⚡",
  "科幻": "🚀",
  "动画": "✨",
  "奇幻": "🔮",
  "战争": "⚔️",
  "犯罪": "🔫",
  "悬疑": "🔍",
  "音乐": "🎵",
  "历史": "📜",
  "传记": "📖",
  "灾难": "🌊",
  "惊悚": "😱",
  "冒险": "🗺️",
  "家庭": "🏠",
  "歌舞": "💃",
};

function getGenreGradient(genre: string): string {
  return genreColors[genre] || "from-gray-900/40 to-gray-800/20";
}

export default function MovieCard({
  movie,
  index,
  isFavorite,
  onToggleFavorite,
}: MovieCardProps) {
  const mainGenre = movie.genre[0] || "剧情";
  const gradient = getGenreGradient(mainGenre);
  const icon = genreIcons[mainGenre] || "🎬";
  const poster = getPoster(movie.title);
  const [imgError, setImgError] = useState(false);

  return (
    <div className="movie-card card-stagger rounded-lg overflow-hidden">
      <Link href={`/movie/${index}`} className="block group">
        <div className={`relative bg-gradient-to-br ${gradient} border border-[rgba(201,168,76,0.12)]`}>
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent z-10" />

          {poster && !imgError ? (
            <div className="relative w-full aspect-[2/3] overflow-hidden">
              <img
                src={poster}
                alt={movie.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                onError={() => setImgError(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,9,7,0.95)] via-[rgba(13,9,7,0.3)] to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center gap-1 mb-1.5">
                  <span className="rating-star text-sm">★</span>
                  <span className="text-[var(--color-gold)] font-semibold text-sm">
                    {movie.rating}
                  </span>
                </div>
                <h3
                  className="text-[var(--color-projector)] text-base font-bold leading-tight group-hover:text-[var(--color-gold)] transition-colors line-clamp-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {movie.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[var(--color-warm-dim)] mt-1">
                  <span>{movie.year}</span>
                  <span className="w-1 h-1 rounded-full bg-[var(--color-gold-dim)]" />
                  <span>{movie.director.name}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative p-5 flex flex-col h-full min-h-[220px]">
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-2xl opacity-60 group-hover:opacity-100 transition-opacity">
                  {icon}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="rating-star text-lg">★</span>
                  <span className="text-[var(--color-gold)] font-semibold text-lg">
                    {movie.rating}
                  </span>
                </div>
              </div>

              <h3
                className="text-[var(--color-projector)] text-lg font-bold leading-tight mb-2 group-hover:text-[var(--color-gold)] transition-colors"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {movie.title}
              </h3>

              <div className="flex items-center gap-2 text-sm text-[var(--color-warm-dim)] mb-3">
                <span>{movie.year}</span>
                <span className="w-1 h-1 rounded-full bg-[var(--color-gold-dim)]" />
                <span>{movie.director.name}</span>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {movie.genre.map((g) => (
                  <span key={g} className="tag-badge text-xs px-2 py-0.5 rounded">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.15)] to-transparent z-10" />
        </div>
      </Link>

      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onToggleFavorite(index);
        }}
        className={`fav-btn absolute top-2 right-2 z-20 w-8 h-8 flex items-center justify-center rounded-full transition-all ${
          isFavorite
            ? "bg-[rgba(201,168,76,0.25)] text-[var(--color-gold)] scale-100 fav-active"
            : "bg-[rgba(0,0,0,0.4)] text-[var(--color-warm-dim)] opacity-0 group-hover:opacity-100 hover:text-[var(--color-gold)]"
        }`}
        title={isFavorite ? "取消收藏" : "收藏"}
      >
        <span className="text-sm">{isFavorite ? "⭐" : "☆"}</span>
      </button>

      {poster && !imgError && (
        <div className="flex flex-wrap gap-1 px-3 py-2 bg-[var(--color-dark-card)] border-x border-b border-[rgba(201,168,76,0.08)]">
          {movie.genre.map((g) => (
            <span key={g} className="tag-badge text-[10px] px-1.5 py-0.5 rounded">
              {g}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
