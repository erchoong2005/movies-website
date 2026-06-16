"use client";

import Link from "next/link";
import { getPoster } from "@/lib/posters";
import type { PassportEntry } from "@/hooks/usePassport";
import type { Movie } from "@/lib/types";

interface Stats {
  totalMovies: number;
  unlockedRegions: number;
  totalRegions: number;
  unlockedGenres: number;
  totalGenres: number;
  genrePercentage: number;
  lastMovie: PassportEntry | null;
}

interface Props {
  stats: Stats;
  entries: PassportEntry[];
  allMovies: Movie[];
}

export default function PassportStats({ stats, entries, allMovies }: Props) {
  const lastFive = entries.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--color-gold)]">
                <rect x="2" y="2" width="20" height="20" rx="2" />
                <circle cx="12" cy="12" r="4" />
                <line x1="12" y1="2" x2="12" y2="6" />
                <line x1="12" y1="18" x2="12" y2="22" />
                <line x1="2" y1="12" x2="6" y2="12" />
                <line x1="18" y1="12" x2="22" y2="12" />
              </svg>
            </div>
            <div>
              <p className="text-[var(--color-gold)] text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                {stats.totalMovies}
              </p>
              <p className="text-[var(--color-warm-dim)] text-xs">已收集影片</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--color-gold)]">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <div>
              <p className="text-[var(--color-gold)] text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                {stats.unlockedRegions}/{stats.totalRegions}
              </p>
              <p className="text-[var(--color-warm-dim)] text-xs">已解锁国家/地区</p>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--color-gold)]">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div>
              <p className="text-[var(--color-gold)] text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
                {stats.unlockedGenres}/{stats.totalGenres}
              </p>
              <p className="text-[var(--color-warm-dim)] text-xs">已探索类型</p>
            </div>
          </div>
        </div>
      </div>

      {/* Genre Progress */}
      <div className="stat-card p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-[var(--color-projector)] font-medium">类型探索进度</span>
          <span className="text-xs text-[var(--color-gold-dim)]">{stats.genrePercentage}%</span>
        </div>
        <div className="relative h-2 rounded-full bg-[rgba(13,9,7,0.6)] border border-[rgba(201,168,76,0.1)] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[rgba(180,60,60,0.6)] to-[rgba(201,168,76,0.4)] transition-all duration-700"
            style={{ width: `${stats.genrePercentage}%` }}
          />
        </div>
      </div>

      {/* Recently Collected */}
      {lastFive.length > 0 && (
        <div className="stat-card p-5">
          <h3 className="text-sm text-[var(--color-projector)] font-medium mb-4">最近收集</h3>
          <div className="space-y-2">
            {lastFive.map((entry) => {
              const poster = getPoster(entry.title);
              return (
                <Link
                  key={entry.movieIndex}
                  href={`/movie/${entry.movieIndex}`}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-[rgba(201,168,76,0.05)] transition-colors group"
                >
                  {poster && (
                    <div className="w-8 h-12 rounded overflow-hidden shrink-0">
                      <img src={poster} alt="" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <span className="text-sm text-[var(--color-warm)] group-hover:text-[var(--color-gold)] transition-colors truncate block">
                      {entry.title}
                    </span>
                    <span className="text-xs text-[var(--color-warm-dim)]">
                      {entry.region.join(" · ")}
                    </span>
                  </div>
                  <span className="text-[10px] text-[var(--color-gold-dim)]">
                    {new Date(entry.timestamp).toLocaleDateString("zh-CN")}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
