"use client";

import Link from "next/link";
import type { Movie } from "@/lib/types";

interface GenreMapProps {
  movies: { movie: Movie; index: number }[];
  genres: string[];
  activeGenre: string | null;
  onGenreSelect: (genre: string | null) => void;
  isFavorite: (index: number) => boolean;
}

const zoneMeta: Record<string, { icon: string; color: string; glow: string }> = {
  "剧情": { icon: "🎬", color: "from-amber-900/30 to-amber-800/10", glow: "rgba(180,140,40,0.3)" },
  "悬疑": { icon: "🔍", color: "from-indigo-900/30 to-indigo-800/10", glow: "rgba(99,102,241,0.3)" },
  "科幻": { icon: "🚀", color: "from-cyan-900/30 to-cyan-800/10", glow: "rgba(34,211,238,0.3)" },
  "动作": { icon: "⚡", color: "from-red-900/30 to-red-800/10", glow: "rgba(239,68,68,0.3)" },
  "爱情": { icon: "💕", color: "from-rose-900/30 to-rose-800/10", glow: "rgba(244,63,94,0.3)" },
  "喜剧": { icon: "😄", color: "from-yellow-900/30 to-yellow-800/10", glow: "rgba(234,179,8,0.3)" },
  "动画": { icon: "✨", color: "from-emerald-900/30 to-emerald-800/10", glow: "rgba(52,211,153,0.3)" },
  "奇幻": { icon: "🔮", color: "from-violet-900/30 to-violet-800/10", glow: "rgba(139,92,246,0.3)" },
  "战争": { icon: "⚔️", color: "from-stone-800/30 to-stone-700/10", glow: "rgba(168,162,158,0.3)" },
  "犯罪": { icon: "🔫", color: "from-slate-800/30 to-slate-700/10", glow: "rgba(148,163,184,0.3)" },
  "音乐": { icon: "🎵", color: "from-pink-900/30 to-pink-800/10", glow: "rgba(236,72,153,0.3)" },
  "历史": { icon: "📜", color: "from-orange-900/30 to-orange-800/10", glow: "rgba(249,115,22,0.3)" },
  "传记": { icon: "📖", color: "from-teal-900/30 to-teal-800/10", glow: "rgba(20,184,166,0.3)" },
  "冒险": { icon: "🗺️", color: "from-lime-900/30 to-lime-800/10", glow: "rgba(132,204,22,0.3)" },
  "家庭": { icon: "🏠", color: "from-sky-900/30 to-sky-800/10", glow: "rgba(56,189,248,0.3)" },
  "惊悚": { icon: "😱", color: "from-neutral-800/30 to-neutral-700/10", glow: "rgba(163,163,163,0.3)" },
  "灾难": { icon: "🌊", color: "from-red-950/30 to-red-900/10", glow: "rgba(185,28,28,0.3)" },
  "歌舞": { icon: "💃", color: "from-fuchsia-900/30 to-fuchsia-800/10", glow: "rgba(217,70,239,0.3)" },
};

export default function GenreMap({
  movies,
  genres,
  activeGenre,
  onGenreSelect,
  isFavorite,
}: GenreMapProps) {
  const genreGroups = genres.map((genre) => {
    const items = movies.filter(({ movie }) => movie.genre.includes(genre));
    return { genre, items };
  }).filter((g) => g.items.length > 0);

  if (activeGenre) {
    const group = genreGroups.find((g) => g.genre === activeGenre);
    if (!group) return null;
    const meta = zoneMeta[activeGenre] || zoneMeta["剧情"];

    return (
      <div className="genre-map-zone-enter">
        <button
          onClick={() => onGenreSelect(null)}
          className="flex items-center gap-2 text-[var(--color-gold-dim)] hover:text-[var(--color-gold)] transition-colors mb-6 text-sm"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          返回全部分区
        </button>

        <div className="rounded-xl border border-[rgba(201,168,76,0.2)] bg-gradient-to-br from-[var(--color-dark-card)] to-[var(--color-dark-surface)] p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">{meta.icon}</span>
            <div>
              <h3
                className="text-xl text-[var(--color-projector)] font-bold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {activeGenre}区
              </h3>
              <p className="text-xs text-[var(--color-warm-dim)]">
                共 {group.items.length} 部影片
              </p>
            </div>
          </div>

          <div className="gold-divider mb-5" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {group.items.map(({ movie, index }) => (
              <Link
                key={movie.title}
                href={`/movie/${index}`}
                className="map-movie-node flex items-center gap-3 p-3 rounded-lg border border-[rgba(201,168,76,0.08)] bg-[rgba(13,9,7,0.5)] hover:border-[rgba(201,168,76,0.25)] hover:bg-[rgba(201,168,76,0.05)] transition-all group"
              >
                <div className="relative">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: meta.glow, boxShadow: `0 0 8px ${meta.glow}` }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--color-projector)] text-sm font-medium truncate group-hover:text-[var(--color-gold)] transition-colors">
                      {movie.title}
                    </span>
                    {isFavorite(index) && <span className="text-xs shrink-0">⭐</span>}
                  </div>
                  <span className="text-xs text-[var(--color-warm-dim)]">
                    {movie.year} · ★{movie.rating}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="genre-map-overview genre-map-zone-enter">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {genreGroups.map(({ genre, items }) => {
          const meta = zoneMeta[genre] || zoneMeta["剧情"];
          return (
            <button
              key={genre}
              onClick={() => onGenreSelect(genre)}
              className={`genre-zone-node group relative overflow-hidden rounded-xl border border-[rgba(201,168,76,0.12)] bg-gradient-to-br ${meta.color} p-5 text-left transition-all hover:border-[rgba(201,168,76,0.35)] hover:scale-[1.03]`}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${meta.glow}, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl group-hover:scale-110 transition-transform">
                    {meta.icon}
                  </span>
                  <span className="text-xs text-[var(--color-warm-dim)] bg-[rgba(0,0,0,0.3)] px-2 py-0.5 rounded-full">
                    {items.length} 部
                  </span>
                </div>

                <h3
                  className="text-[var(--color-projector)] font-bold text-lg mb-1 group-hover:text-[var(--color-gold)] transition-colors"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {genre}区
                </h3>

                <div className="flex flex-wrap gap-1 mt-2">
                  {items.slice(0, 3).map(({ movie }) => (
                    <span
                      key={movie.title}
                      className="text-[10px] text-[var(--color-warm-dim)] bg-[rgba(0,0,0,0.25)] px-1.5 py-0.5 rounded"
                    >
                      {movie.title}
                    </span>
                  ))}
                  {items.length > 3 && (
                    <span className="text-[10px] text-[var(--color-gold-dim)] bg-[rgba(0,0,0,0.25)] px-1.5 py-0.5 rounded">
                      +{items.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: `linear-gradient(90deg, transparent, ${meta.glow}, transparent)`,
                }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
