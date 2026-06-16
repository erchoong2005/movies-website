"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePassport } from "@/hooks/usePassport";
import { getAllMovies } from "@/lib/movies";
import { getPoster } from "@/lib/posters";
import PassportStats from "./PassportStats";

const REGION_META: Record<string, { label: string; icon: string; color: string; bgGradient: string }> = {
  "中国": { label: "中国 · China", icon: "🇨🇳", color: "from-red-900/40 to-red-800/10", bgGradient: "from-[rgba(180,40,40,0.08)] to-[rgba(180,40,40,0.02)]" },
  "美国": { label: "美国 · USA", icon: "🇺🇸", color: "from-blue-900/40 to-red-900/10", bgGradient: "from-[rgba(40,60,180,0.08)] to-[rgba(180,40,40,0.02)]" },
  "日本": { label: "日本 · Japan", icon: "🇯🇵", color: "from-red-900/40 to-white/5", bgGradient: "from-[rgba(180,40,40,0.08)] to-[rgba(255,255,255,0.02)]" },
  "韩国": { label: "韩国 · Korea", icon: "🇰🇷", color: "from-blue-900/40 to-red-900/10", bgGradient: "from-[rgba(40,60,180,0.08)] to-[rgba(180,40,40,0.02)]" },
  "欧洲": { label: "欧洲 · Europe", icon: "🇪🇺", color: "from-yellow-900/40 to-blue-900/10", bgGradient: "from-[rgba(180,160,40,0.08)] to-[rgba(40,60,180,0.02)]" },
};

const GENRE_LIST = ["剧情", "科幻", "动作", "犯罪", "悬疑", "爱情"];

const REGION_KEYS = ["中国", "美国", "日本", "韩国", "欧洲"];

export default function PassportPage() {
  const {
    entries, hydrated, getRegionBreakdown, getGenreBreakdown, getStats,
  } = usePassport();
  const [activeTab, setActiveTab] = useState<"overview" | "regions" | "genres" | "collection">("overview");
  const [flipped, setFlipped] = useState(false);

  const allMovies = getAllMovies();

  const movieIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    allMovies.forEach((m, i) => map.set(m.title, i));
    return map;
  }, [allMovies]);

  useEffect(() => {
    if (!hydrated) return;
  }, [hydrated]);

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-dark)]">
        <div className="reel-loader" />
      </div>
    );
  }

  const stats = getStats();
  const regionCounts = getRegionBreakdown();
  const genreInfo = getGenreBreakdown();

  const sortedEntries = [...entries].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <main className="relative min-h-screen bg-[var(--color-dark)]">
      <div className="passport-bg" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/home"
            className="inline-flex items-center gap-2 text-[var(--color-gold-dim)] hover:text-[var(--color-gold)] transition-colors text-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            返回放映厅
          </Link>
        </div>

        {/* Passport Cover */}
        <div className={`passport-cover ${flipped ? "flipped" : ""}`}>
          <div className="passport-cover-inner">
            {/* Front Cover */}
            <div className="passport-cover-front">
              <div className="passport-cover-ornament" />
              <div className="flex flex-col items-center justify-center h-full px-8 py-12 text-center">
                <div className="mb-3">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[var(--color-gold)] opacity-80">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <circle cx="12" cy="12" r="4" />
                    <path d="M16 12a4 4 0 0 0-8 0" />
                    <line x1="12" y1="12" x2="12" y2="16" />
                  </svg>
                </div>
                <h1 className="text-[var(--color-gold)] text-3xl sm:text-4xl font-bold mb-2" style={{ fontFamily: "var(--font-display)" }}>
                  Movie Passport
                </h1>
                <p className="text-[var(--color-warm-dim)] text-sm tracking-[0.2em] mb-4">
                  观影护照
                </p>
                <div className="gold-divider w-24 mx-auto mb-4" />
                <p className="text-[rgba(168,152,120,0.6)] text-xs tracking-[0.15em]">
                  CINEMA EXPLORER · GLOBAL COLLECTION
                </p>
                <div className="mt-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-gold)] opacity-60" />
                  <span className="text-[var(--color-gold-dim)] text-xs">
                    {stats.totalMovies} 部影片已收集
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[var(--color-gold)] opacity-60" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mt-8 mb-6">
          {[
            { key: "overview" as const, label: "总览", icon: "📊" },
            { key: "regions" as const, label: "国家地区", icon: "🌍" },
            { key: "genres" as const, label: "类型探索", icon: "🎭" },
            { key: "collection" as const, label: "收藏清单", icon: "📚" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg text-sm transition-all border ${
                activeTab === tab.key
                  ? "bg-[rgba(201,168,76,0.15)] border-[var(--color-gold)] text-[var(--color-gold)]"
                  : "bg-[rgba(13,9,7,0.5)] border-[rgba(201,168,76,0.1)] text-[var(--color-warm-dim)] hover:border-[rgba(201,168,76,0.25)]"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="passport-page">
          {activeTab === "overview" && <PassportStats stats={stats} entries={sortedEntries} allMovies={allMovies} />}

          {activeTab === "regions" && (
            <div className="space-y-4">
              {REGION_KEYS.map((region) => {
                const meta = REGION_META[region];
                const count = regionCounts[region] || 0;
                const hasStamp = count > 0;
                const allRegionMovies = allMovies.filter((m) =>
                  m.region.some((r) => {
                    if (region === "欧洲") return ["英国", "法国", "德国", "意大利", "西班牙", "波兰", "瑞士"].includes(r);
                    if (region === "中国") return r.includes("中国");
                    return r === region;
                  })
                );

                return (
                  <div
                    key={region}
                    className={`passport-region-page rounded-xl border overflow-hidden transition-all ${
                      hasStamp
                        ? "border-[rgba(201,168,76,0.25)] bg-gradient-to-br " + meta.bgGradient
                        : "border-[rgba(201,168,76,0.08)] bg-[rgba(13,9,7,0.4)] opacity-50"
                    }`}
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{meta.icon}</span>
                          <div>
                            <h3 className="text-[var(--color-projector)] font-bold text-lg" style={{ fontFamily: "var(--font-display)" }}>
                              {meta.label}
                            </h3>
                            <p className="text-[var(--color-warm-dim)] text-xs">
                              {hasStamp ? `${count} 部影片` : "尚未解锁"}
                            </p>
                          </div>
                        </div>
                        {hasStamp && (
                          <div className="stamp-badge">
                            <div className="stamp-circle">
                              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#b43c3c" strokeWidth="1.2">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="8 12 11 15 16 9" />
                              </svg>
                            </div>
                            <span className="stamp-text">{count}</span>
                          </div>
                        )}
                      </div>

                      {hasStamp && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {allRegionMovies.map((m) => {
                            const movieIdx = movieIndexMap.get(m.title);
                            if (movieIdx === undefined) return null;
                            const inPassport = sortedEntries.some((e) => e.movieIndex === movieIdx);
                            if (!inPassport) return null;
                            const poster = getPoster(m.title);
                            return (
                              <Link
                                key={m.title}
                                href={`/movie/${movieIdx}`}
                                className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgba(13,9,7,0.5)] border border-[rgba(201,168,76,0.1)] hover:border-[rgba(201,168,76,0.3)] transition-all"
                              >
                                {poster && (
                                  <div className="w-6 h-8 rounded overflow-hidden shrink-0">
                                    <img src={poster} alt="" className="w-full h-full object-cover" />
                                  </div>
                                )}
                                <span className="text-xs text-[var(--color-warm)] group-hover:text-[var(--color-gold)] transition-colors">
                                  {m.title}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Stamp border decoration */}
                    {hasStamp && (
                      <div className="h-1 bg-gradient-to-r from-transparent via-[rgba(180,60,60,0.3)] to-transparent" />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "genres" && (
            <div className="rounded-xl border border-[rgba(201,168,76,0.15)] bg-gradient-to-br from-[var(--color-dark-card)] to-[var(--color-dark-surface)] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[var(--color-projector)] font-bold text-lg" style={{ fontFamily: "var(--font-display)" }}>
                  类型探索进度
                </h3>
                <span className="text-sm text-[var(--color-gold)]">
                  {genreInfo.count} / {genreInfo.totalCount}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="relative h-3 rounded-full bg-[rgba(13,9,7,0.6)] border border-[rgba(201,168,76,0.1)] mb-6 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[rgba(180,60,60,0.6)] via-[rgba(201,168,76,0.5)] to-[rgba(201,168,76,0.3)] transition-all duration-700"
                  style={{ width: `${genreInfo.percentage}%` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.05)] to-transparent" />
              </div>

              {/* Genre Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {GENRE_LIST.map((genre) => {
                  const unlocked = genreInfo.collected.includes(genre);
                  return (
                    <div
                      key={genre}
                      className={`relative rounded-lg border p-4 transition-all ${
                        unlocked
                          ? "border-[rgba(201,168,76,0.25)] bg-[rgba(201,168,76,0.05)]"
                          : "border-[rgba(201,168,76,0.08)] bg-[rgba(13,9,7,0.3)] opacity-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">
                            {unlocked ? "🎭" : "🔒"}
                          </span>
                          <span className={`text-sm font-medium ${unlocked ? "text-[var(--color-projector)]" : "text-[var(--color-warm-dim)]"}`}>
                            {genre}
                          </span>
                        </div>
                        {unlocked && (
                          <span className="text-xs text-[rgba(180,60,60,0.8)]">✓</span>
                        )}
                      </div>
                      {unlocked && (
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[rgba(180,60,60,0.3)] to-transparent" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "collection" && (
            <div>
              {sortedEntries.length === 0 ? (
                <div className="text-center py-16 rounded-xl border border-[rgba(201,168,76,0.1)] bg-[var(--color-dark-card)]">
                  <div className="text-4xl mb-4 opacity-40">📕</div>
                  <p className="text-[var(--color-warm-dim)] text-lg">护照还是空的</p>
                  <p className="text-[var(--color-gold-dim)] text-sm mt-2">浏览电影并将喜欢的加入护照</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {sortedEntries.map((entry) => {
                    const poster = getPoster(entry.title);
                    return (
                      <Link
                        key={entry.movieIndex}
                        href={`/movie/${entry.movieIndex}`}
                        className="flex items-center gap-4 p-4 rounded-xl border border-[rgba(201,168,76,0.1)] bg-[rgba(13,9,7,0.4)] hover:border-[rgba(201,168,76,0.25)] hover:bg-[rgba(201,168,76,0.03)] transition-all group"
                      >
                        {poster && (
                          <div className="w-10 h-14 rounded overflow-hidden shrink-0">
                            <img src={poster} alt="" className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[var(--color-projector)] font-medium group-hover:text-[var(--color-gold)] transition-colors truncate">
                              {entry.title}
                            </span>
                            <span className="text-xs text-[var(--color-gold-dim)]">★</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-[var(--color-warm-dim)] mt-0.5">
                            <span>{entry.region.join(" / ")}</span>
                            <span className="w-1 h-1 rounded-full bg-[var(--color-gold-dim)]" />
                            <span>{entry.genre.join(" · ")}</span>
                          </div>
                        </div>
                        <div className="text-xs text-[var(--color-gold-dim)] shrink-0">
                          {new Date(entry.timestamp).toLocaleDateString("zh-CN")}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <footer className="text-center mt-12 mb-8">
          <div className="gold-divider mx-auto max-w-xs mb-6" />
          <p className="text-[var(--color-gold-dim)] text-xs tracking-[0.2em]">
            MOVIE PASSPORT · CINEMA EXPLORER
          </p>
        </footer>
      </div>
    </main>
  );
}
