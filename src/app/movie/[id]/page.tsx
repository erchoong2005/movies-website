import Link from "next/link";
import { notFound } from "next/navigation";
import { getMovieByIndex, getAllMovies } from "@/lib/movies";
import { getPoster } from "@/lib/posters";
import DetailFavButton from "@/components/DetailFavButton";
import DetailPoster from "@/components/DetailPoster";
import PassportButton from "@/components/PassportButton";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: PageProps) {
  const { id } = await params;
  const index = parseInt(id, 10);
  const movie = getMovieByIndex(index);

  if (!movie) {
    notFound();
  }

  const allMovies = getAllMovies();

  const relatedMovies = allMovies
    .map((m, i) => ({ movie: m, index: i }))
    .filter(
      (item) =>
        item.index !== index &&
        (item.movie.genre.some((g) => movie.genre.includes(g)) ||
          item.movie.director.name === movie.director.name)
    )
    .slice(0, 4);

  const poster = getPoster(movie.title);

  return (
    <main className="detail-enter relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex items-center justify-between">
        <Link
          href="/home"
          className="inline-flex items-center gap-2 text-[var(--color-gold-dim)] hover:text-[var(--color-gold)] transition-colors text-sm"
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
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          返回放映厅
        </Link>
        <div className="flex items-center gap-3">
          <PassportButton index={index} />
          <DetailFavButton index={index} />
        </div>
      </div>

      <div className="relative rounded-xl border border-[rgba(201,168,76,0.15)] bg-gradient-to-br from-[var(--color-dark-card)] to-[var(--color-dark-surface)] overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--color-gold)] to-transparent opacity-40" />

        {poster && <DetailPoster src={poster} alt={movie.title} />}

        <div className="p-6 sm:p-8 md:p-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs text-[var(--color-gold-dim)] tracking-[0.2em] uppercase">
              Now Showing
            </span>
            <div className="gold-divider flex-1" />
          </div>

          <h1
            className="cinema-title text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-shadow-gold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="flex items-center gap-2 bg-[rgba(201,168,76,0.08)] border border-[rgba(201,168,76,0.2)] rounded-lg px-4 py-2">
              <span className="rating-star text-2xl">★</span>
              <span className="text-[var(--color-gold)] text-2xl font-bold">
                {movie.rating}
              </span>
              <span className="text-[var(--color-warm-dim)] text-sm">/10</span>
            </div>

            <div className="flex items-center gap-2 text-[var(--color-warm)]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-[var(--color-gold-dim)]"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{movie.duration} 分钟</span>
            </div>

            <div className="flex items-center gap-2 text-[var(--color-warm)]">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-[var(--color-gold-dim)]"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>{movie.year} 年</span>
            </div>
          </div>

          <div className="gold-divider mb-8" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-[var(--color-gold-dim)] text-xs tracking-[0.15em] uppercase mb-2">
                Director / 导演
              </h3>
              <p className="text-[var(--color-projector)] text-lg">
                {movie.director.name}
              </p>
              <p className="text-[var(--color-warm-dim)] text-sm mt-0.5">
                {movie.director.region}
              </p>
            </div>

            <div>
              <h3 className="text-[var(--color-gold-dim)] text-xs tracking-[0.15em] uppercase mb-2">
                Region / 制片地区
              </h3>
              <div className="flex flex-wrap gap-2">
                {movie.region.map((r) => (
                  <span
                    key={r}
                    className="tag-badge text-sm px-3 py-1 rounded"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-[var(--color-gold-dim)] text-xs tracking-[0.15em] uppercase mb-3">
              Genre / 类型
            </h3>
            <div className="flex flex-wrap gap-2">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="tag-badge text-sm px-4 py-1.5 rounded-lg"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div className="gold-divider mb-8" />

          <div className="mb-8">
            <h3 className="text-[var(--color-gold-dim)] text-xs tracking-[0.15em] uppercase mb-4">
              Synopsis / 剧情简介
            </h3>
            <p className="text-[var(--color-warm)] text-base sm:text-lg leading-relaxed sm:leading-loose">
              {movie.summary}
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(201,168,76,0.2)] to-transparent" />
      </div>

      {relatedMovies.length > 0 && (
        <div className="mt-12 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <h2
              className="text-[var(--color-gold)] text-lg"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Related Films
            </h2>
            <div className="gold-divider flex-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedMovies.map(({ movie: m, index: i }) => (
              <Link
                key={m.title}
                href={`/movie/${i}`}
                className="block p-4 rounded-lg border border-[rgba(201,168,76,0.1)] bg-[var(--color-dark-card)] hover:border-[rgba(201,168,76,0.3)] transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[var(--color-projector)] font-semibold">
                    {m.title}
                  </h3>
                  <div className="flex items-center gap-1 shrink-0">
                    <span className="rating-star text-sm">★</span>
                    <span className="text-[var(--color-gold)] text-sm font-medium">
                      {m.rating}
                    </span>
                  </div>
                </div>
                <p className="text-[var(--color-warm-dim)] text-sm mt-1">
                  {m.year} · {m.director.name}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      <footer className="text-center mt-12 mb-8">
        <div className="gold-divider mx-auto max-w-xs mb-6" />
        <p className="text-[var(--color-gold-dim)] text-xs tracking-[0.2em]">
          CLASSIC CINEMA · PROJECTION ROOM
        </p>
      </footer>
    </main>
  );
}
