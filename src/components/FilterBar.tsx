"use client";

interface FilterBarProps {
  genres: string[];
  activeGenre: string | null;
  onGenreChange: (genre: string | null) => void;
  showFavorites: boolean;
  onToggleFavorites: () => void;
  favoriteCount: number;
  viewMode: "grid" | "map";
  onViewModeChange: (mode: "grid" | "map") => void;
}

const genreMeta: Record<string, { icon: string; label: string }> = {
  "剧情": { icon: "🎬", label: "剧情区" },
  "悬疑": { icon: "🔍", label: "悬疑区" },
  "科幻": { icon: "🚀", label: "科幻区" },
  "动作": { icon: "🎭", label: "动作区" },
  "爱情": { icon: "💕", label: "爱情区" },
  "喜剧": { icon: "😄", label: "喜剧区" },
  "动画": { icon: "✨", label: "动画区" },
  "奇幻": { icon: "🔮", label: "奇幻区" },
  "战争": { icon: "⚔️", label: "战争区" },
  "犯罪": { icon: "🔫", label: "犯罪区" },
  "音乐": { icon: "🎵", label: "音乐区" },
  "历史": { icon: "📜", label: "历史区" },
  "传记": { icon: "📖", label: "传记区" },
  "冒险": { icon: "🗺️", label: "冒险区" },
  "家庭": { icon: "🏠", label: "家庭区" },
  "惊悚": { icon: "😱", label: "惊悚区" },
  "灾难": { icon: "🌊", label: "灾难区" },
  "歌舞": { icon: "💃", label: "歌舞区" },
};

export default function FilterBar({
  genres,
  activeGenre,
  onGenreChange,
  showFavorites,
  onToggleFavorites,
  favoriteCount,
  viewMode,
  onViewModeChange,
}: FilterBarProps) {
  return (
    <div className="filter-bar rounded-xl border border-[rgba(201,168,76,0.15)] bg-gradient-to-b from-[rgba(26,18,16,0.9)] to-[rgba(21,16,13,0.95)] p-4 mb-6">
      <div className="flex items-center justify-between gap-4 mb-3 flex-wrap">
        <div className="flex items-center gap-3">
          <span className="text-xs text-[var(--color-gold-dim)] tracking-[0.15em] uppercase">
            Filters
          </span>
          <button
            onClick={onToggleFavorites}
            className={`fav-filter-btn flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all ${
              showFavorites
                ? "bg-[rgba(201,168,76,0.2)] border border-[var(--color-gold)] text-[var(--color-gold)]"
                : "bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.15)] text-[var(--color-warm-dim)] hover:border-[rgba(201,168,76,0.3)]"
            }`}
          >
            <span>{showFavorites ? "⭐" : "☆"}</span>
            <span>我的收藏</span>
            {favoriteCount > 0 && (
              <span className="ml-1 text-xs bg-[rgba(201,168,76,0.2)] px-1.5 py-0.5 rounded-full">
                {favoriteCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onViewModeChange("grid")}
            className={`view-toggle p-2 rounded-lg transition-all ${
              viewMode === "grid"
                ? "bg-[rgba(201,168,76,0.15)] text-[var(--color-gold)]"
                : "text-[var(--color-warm-dim)] hover:text-[var(--color-gold-dim)]"
            }`}
            title="海报墙模式"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
          </button>
          <button
            onClick={() => onViewModeChange("map")}
            className={`view-toggle p-2 rounded-lg transition-all ${
              viewMode === "map"
                ? "bg-[rgba(201,168,76,0.15)] text-[var(--color-gold)]"
                : "text-[var(--color-warm-dim)] hover:text-[var(--color-gold-dim)]"
            }`}
            title="地图模式"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
              <line x1="8" y1="2" x2="8" y2="18" />
              <line x1="16" y1="6" x2="16" y2="22" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onGenreChange(null)}
          className={`genre-chip px-3 py-1.5 rounded-lg text-xs transition-all ${
            activeGenre === null
              ? "bg-[rgba(201,168,76,0.2)] border border-[var(--color-gold)] text-[var(--color-gold)]"
              : "bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.1)] text-[var(--color-warm-dim)] hover:border-[rgba(201,168,76,0.25)]"
          }`}
        >
          🎬 全部
        </button>
        {genres.map((g) => {
          const meta = genreMeta[g] || { icon: "🎬", label: g };
          return (
            <button
              key={g}
              onClick={() => onGenreChange(g)}
              className={`genre-chip px-3 py-1.5 rounded-lg text-xs transition-all ${
                activeGenre === g
                  ? "bg-[rgba(201,168,76,0.2)] border border-[var(--color-gold)] text-[var(--color-gold)]"
                  : "bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.1)] text-[var(--color-warm-dim)] hover:border-[rgba(201,168,76,0.25)]"
              }`}
            >
              {meta.icon} {g}
            </button>
          );
        })}
      </div>
    </div>
  );
}
