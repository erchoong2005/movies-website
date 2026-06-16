"use client";

interface SearchConsoleProps {
  query: string;
  onChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}

export default function SearchConsole({
  query,
  onChange,
  resultCount,
  totalCount,
}: SearchConsoleProps) {
  return (
    <div className="search-console rounded-xl p-5 mb-8">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[var(--color-gold)] opacity-80" />
          <div className="w-2 h-2 rounded-full bg-[var(--color-gold-dim)] opacity-60" />
          <div className="w-2 h-2 rounded-full bg-[var(--color-curtain-light)] opacity-60" />
        </div>
        <h2
          className="text-sm tracking-[0.2em] uppercase text-[var(--color-gold-dim)]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Projection Console
        </h2>
      </div>

      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-gold-dim)]">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="输入片名、导演或类型进行搜索..."
          className="search-input w-full pl-12 pr-4 py-3 rounded-lg text-base"
        />
        {query && (
          <button
            onClick={() => onChange("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-warm-dim)] hover:text-[var(--color-gold)] transition-colors"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between mt-3 px-1">
        <span className="text-xs text-[var(--color-warm-dim)]">
          {query ? (
            <>
              搜索 &quot;{query}&quot; — 找到{" "}
              <span className="text-[var(--color-gold)]">{resultCount}</span>{" "}
              部影片
            </>
          ) : (
            <>
              共收录{" "}
              <span className="text-[var(--color-gold)]">{totalCount}</span>{" "}
              部经典影片
            </>
          )}
        </span>
        <span className="text-xs text-[var(--color-gold-dim)] tracking-wider">
          SEARCH · BY · TITLE · DIRECTOR · GENRE
        </span>
      </div>
    </div>
  );
}
