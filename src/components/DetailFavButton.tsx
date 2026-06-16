"use client";

import { useFavorites } from "@/hooks/useFavorites";

interface DetailFavButtonProps {
  index: number;
}

export default function DetailFavButton({ index }: DetailFavButtonProps) {
  const { isFavorite, toggle, hydrated } = useFavorites();

  if (!hydrated) {
    return (
      <div className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.15)] bg-[rgba(201,168,76,0.05)] flex items-center justify-center">
        <span className="text-lg opacity-30">☆</span>
      </div>
    );
  }

  const fav = isFavorite(index);

  return (
    <button
      onClick={() => toggle(index)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
        fav
          ? "bg-[rgba(201,168,76,0.15)] border-[var(--color-gold)] text-[var(--color-gold)]"
          : "bg-[rgba(201,168,76,0.05)] border-[rgba(201,168,76,0.15)] text-[var(--color-warm-dim)] hover:border-[rgba(201,168,76,0.3)]"
      }`}
    >
      <span className={`text-lg ${fav ? "fav-active" : ""}`}>
        {fav ? "⭐" : "☆"}
      </span>
      <span className="text-sm font-medium">
        {fav ? "已收藏" : "收藏"}
      </span>
    </button>
  );
}
