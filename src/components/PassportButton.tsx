"use client";

import { useState, useEffect } from "react";
import { usePassport } from "@/hooks/usePassport";

interface PassportButtonProps {
  index: number;
}

export default function PassportButton({ index }: PassportButtonProps) {
  const { isInPassport, addEntry, removeEntry, hydrated } = usePassport();
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    if (animating) {
      const timer = setTimeout(() => setAnimating(false), 800);
      return () => clearTimeout(timer);
    }
  }, [animating]);

  if (!hydrated) {
    return (
      <div className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.15)] bg-[rgba(201,168,76,0.05)]" />
    );
  }

  const inPassport = isInPassport(index);

  const handleClick = () => {
    if (inPassport) {
      removeEntry(index);
    } else {
      addEntry(index);
      setAnimating(true);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
          inPassport
            ? "bg-[rgba(180,60,60,0.15)] border-[#b43c3c] text-[#d4726a]"
            : "bg-[rgba(201,168,76,0.05)] border-[rgba(201,168,76,0.15)] text-[var(--color-warm-dim)] hover:border-[rgba(201,168,76,0.3)]"
        }`}
      >
        <span className="text-lg">
          {inPassport ? "📖" : "📕"}
        </span>
        <span className="text-sm font-medium">
          {inPassport ? "已收入护照" : "加入护照"}
        </span>
      </button>

      {animating && (
        <div className="stamp-print absolute -top-2 -right-2 z-10 pointer-events-none">
          <span className="text-xl">🕹️</span>
        </div>
      )}
    </div>
  );
}
