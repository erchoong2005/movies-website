"use client";

import { useState, useEffect, useCallback } from "react";
import { getAllMovies } from "@/lib/movies";

const PASSPORT_KEY = "cinema-passport";
const ANIMATED_KEY = "cinema-passport-animated";

export interface PassportEntry {
  movieIndex: number;
  title: string;
  region: string[];
  genre: string[];
  timestamp: number;
}

export interface StampAnimation {
  type: "stamp" | "region_unlock" | "genre_unlock";
  title?: string;
  region?: string;
  genre?: string;
  id: number;
}

const REGION_MAP: Record<string, string[]> = {
  "中国": ["中国", "中国台湾", "中国香港"],
  "美国": ["美国"],
  "日本": ["日本"],
  "韩国": ["韩国"],
  "欧洲": ["英国", "法国", "德国", "意大利", "西班牙", "波兰", "瑞士", "俄罗斯"],
};

const EUROPE_REGIONS = new Set(["英国", "法国", "德国", "意大利", "西班牙", "波兰", "瑞士", "俄罗斯"]);

function classifyRegion(region: string): string | null {
  if (region === "美国") return "美国";
  if (region === "日本") return "日本";
  if (region === "韩国") return "韩国";
  if (region.includes("中国")) return "中国";
  if (EUROPE_REGIONS.has(region)) return "欧洲";
  return null;
}

function loadEntries(): PassportEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(PASSPORT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadAnimated(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ANIMATED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAnimated(ids: number[]) {
  localStorage.setItem(ANIMATED_KEY, JSON.stringify(ids));
}

export function usePassport() {
  const [entries, setEntries] = useState<PassportEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [animations, setAnimations] = useState<StampAnimation[]>([]);
  const [animatedIds, setAnimatedIds] = useState<number[]>([]);

  useEffect(() => {
    setEntries(loadEntries());
    setAnimatedIds(loadAnimated());
    setHydrated(true);
  }, []);

  const getRegionBreakdown = useCallback(() => {
    const counts: Record<string, number> = { "中国": 0, "美国": 0, "日本": 0, "韩国": 0, "欧洲": 0 };
    const movieSet = new Set<number>();

    entries.forEach((e) => {
      if (movieSet.has(e.movieIndex)) return;
      movieSet.add(e.movieIndex);
      e.region.forEach((r) => {
        const key = classifyRegion(r);
        if (key) counts[key]++;
      });
    });

    return counts;
  }, [entries]);

  const getGenreBreakdown = useCallback(() => {
    const allMovies = getAllMovies();
    const targetGenres = ["剧情", "科幻", "动作", "犯罪", "悬疑", "爱情"];
    const collected = new Set<string>();

    entries.forEach((e) => {
      e.genre.forEach((g) => {
        if (targetGenres.includes(g)) collected.add(g);
      });
    });

    return {
      collected: Array.from(collected),
      total: targetGenres,
      count: collected.size,
      totalCount: targetGenres.length,
      percentage: Math.round((collected.size / targetGenres.length) * 100),
    };
  }, [entries]);

  const getStats = useCallback(() => {
    const movieSet = new Set<number>();
    entries.forEach((e) => movieSet.add(e.movieIndex));

    const regionCounts = getRegionBreakdown();
    const unlockedRegions = Object.entries(regionCounts).filter(([, c]) => c > 0).length;

    const genreInfo = getGenreBreakdown();

    const sorted = [...entries].sort((a, b) => b.timestamp - a.timestamp);
    const lastMovie = sorted.length > 0 ? sorted[0] : null;

    return {
      totalMovies: movieSet.size,
      unlockedRegions,
      totalRegions: 5,
      unlockedGenres: genreInfo.count,
      totalGenres: genreInfo.totalCount,
      genrePercentage: genreInfo.percentage,
      lastMovie,
    };
  }, [entries, getRegionBreakdown, getGenreBreakdown]);

  const addEntry = useCallback((movieIndex: number) => {
    const allMovies = getAllMovies();
    const movie = allMovies[movieIndex];
    if (!movie) return;

    setEntries((prev) => {
      if (prev.some((e) => e.movieIndex === movieIndex)) return prev;

      const newEntry: PassportEntry = {
        movieIndex,
        title: movie.title,
        region: movie.region,
        genre: movie.genre,
        timestamp: Date.now(),
      };

      const next = [...prev, newEntry];
      localStorage.setItem(PASSPORT_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const removeEntry = useCallback((movieIndex: number) => {
    setEntries((prev) => {
      const next = prev.filter((e) => e.movieIndex !== movieIndex);
      localStorage.setItem(PASSPORT_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isInPassport = useCallback(
    (movieIndex: number) => entries.some((e) => e.movieIndex === movieIndex),
    [entries]
  );

  const hasAnimationPlayed = useCallback(
    (id: number) => animatedIds.includes(id),
    [animatedIds]
  );

  const markAnimationPlayed = useCallback((id: number) => {
    setAnimatedIds((prev) => {
      const next = [...prev, id];
      saveAnimated(next);
      return next;
    });
  }, []);

  return {
    entries,
    hydrated,
    animations,
    setAnimations,
    addEntry,
    removeEntry,
    isInPassport,
    getRegionBreakdown,
    getGenreBreakdown,
    getStats,
    hasAnimationPlayed,
    markAnimationPlayed,
  };
}
