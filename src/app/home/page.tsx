"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { getAllMovies, searchMovies } from "@/lib/movies";
import { useFavorites } from "@/hooks/useFavorites";
import MovieCard from "@/components/MovieCard";
import SearchConsole from "@/components/SearchConsole";
import FilterBar from "@/components/FilterBar";
import RandomButton from "@/components/RandomButton";
import GenreMap from "@/components/GenreMap";

export default function Home() {
  const allMovies = useMemo(() => getAllMovies(), []);
  const { favorites, hydrated, toggle, isFavorite } = useFavorites();

  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState<string | null>(null);
  const [showFavorites, setShowFavorites] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");

  const allGenres = useMemo(() => {
    const set = new Set<string>();
    allMovies.forEach((m) => m.genre.forEach((g) => set.add(g)));
    return Array.from(set);
  }, [allMovies]);

  const filtered = useMemo(() => {
    let results = searchMovies(query);
    if (activeGenre) {
      results = results.filter((m) => m.genre.includes(activeGenre));
    }
    if (showFavorites && hydrated) {
      const favSet = new Set(favorites);
      results = results.filter((m) => favSet.has(allMovies.indexOf(m)));
    }
    return results;
  }, [query, activeGenre, showFavorites, favorites, allMovies, hydrated]);

  const moviesWithIndex = useMemo(
    () => filtered.map((m) => ({ movie: m, index: allMovies.indexOf(m) })),
    [filtered, allMovies]
  );

  return (
    <main className="page-enter relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="text-center mb-10 pt-6">
        <div className="flex items-center justify-center gap-4 mb-3">
          <div className="gold-divider flex-1 max-w-[80px]" />
          <span className="text-[var(--color-gold-dim)] text-xs tracking-[0.3em] uppercase">
            Est. 1895
          </span>
          <div className="gold-divider flex-1 max-w-[80px]" />
        </div>

        <h1
          className="cinema-title text-4xl sm:text-5xl md:text-6xl font-bold mb-3 text-shadow-gold"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Classic Cinema
        </h1>

        <p className="text-[var(--color-warm-dim)] text-sm tracking-[0.15em]">
          经典电影 · 光影记忆 · 永恒珍藏
        </p>

        <div className="gold-divider mt-6 mx-auto max-w-md" />
      </header>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4 mb-6">
        <div className="flex-1">
          <SearchConsole
            query={query}
            onChange={setQuery}
            resultCount={filtered.length}
            totalCount={allMovies.length}
          />
        </div>
        <div className="shrink-0 sm:mb-8">
          <RandomButton movies={allMovies} />
        </div>
      </div>

      <FilterBar
        genres={allGenres}
        activeGenre={activeGenre}
        onGenreChange={setActiveGenre}
        showFavorites={showFavorites}
        onToggleFavorites={() => setShowFavorites((v) => !v)}
        favoriteCount={favorites.length}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {viewMode === "map" ? (
        <GenreMap
          movies={moviesWithIndex}
          genres={allGenres}
          activeGenre={activeGenre}
          onGenreSelect={setActiveGenre}
          isFavorite={isFavorite}
        />
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-4xl mb-4 opacity-40">🎞️</div>
          <p className="text-[var(--color-warm-dim)] text-lg">
            {showFavorites ? "还没有收藏任何电影" : "未找到匹配的影片"}
          </p>
          <p className="text-[var(--color-gold-dim)] text-sm mt-2">
            {showFavorites ? "点击卡片上的 ☆ 收藏喜欢的电影" : "尝试其他关键词或分类"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {moviesWithIndex.map(({ movie, index }) => (
            <MovieCard
              key={movie.title}
              movie={movie}
              index={index}
              isFavorite={isFavorite(index)}
              onToggleFavorite={toggle}
            />
          ))}
        </div>
      )}

      {/* Passport Entry Button */}
      <div className="flex justify-center mb-8">
        <Link
          href="/passport"
          className="group relative inline-flex items-center gap-3 px-6 py-3 rounded-xl
            border border-[rgba(180,60,60,0.3)]
            bg-[rgba(180,60,60,0.08)]
            text-[#d4726a] text-sm tracking-[0.15em]
            transition-all duration-500
            hover:border-[rgba(180,60,60,0.6)]
            hover:bg-[rgba(180,60,60,0.15)]
            hover:shadow-[0_0_25px_rgba(180,60,60,0.15)]
            overflow-hidden"
        >
          <span className="text-lg">📖</span>
          <span className="font-medium">观影护照</span>
          <span className="text-[#d4726a]/60 text-xs">Movie Passport</span>
          <span className="absolute inset-0 overflow-hidden pointer-events-none">
            <span className="absolute top-0 left-[-100%] w-[60%] h-full bg-gradient-to-r from-transparent via-[rgba(180,60,60,0.15)] to-transparent transition-none group-hover:left-[200%] group-hover:duration-[0.8s]" />
          </span>
        </Link>
      </div>

      <footer className="text-center mt-4 mb-8">
        <div className="gold-divider mx-auto max-w-xs mb-6" />
        <p className="text-[var(--color-gold-dim)] text-xs tracking-[0.2em]">
          CLASSIC CINEMA · PROJECTION ROOM
        </p>
      </footer>
    </main>
  );
}
