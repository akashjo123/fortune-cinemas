import Image from "next/image";
import Link from "next/link";
import type { MovieItem } from "@/data/movies";

interface MovieCardProps {
  movie: MovieItem;
  index: number;
  href?: string;
  isSelected?: boolean;
  onSelect?: (movie: MovieItem) => void;
}

const VARIANT_GRADIENTS: Record<NonNullable<MovieItem["placeholderVariant"]>, string> = {
  warm: "from-[#C5A36A]/10 via-transparent to-[#080808]/90",
  deep: "from-[#080808]/40 via-[#141414]/20 to-[#080808]/95",
  horizon: "from-[#C5A36A]/6 via-[#080808]/35 to-[#080808]/95",
};

export function MovieCard({
  movie,
  index,
  href = `/movies?film=${movie.id}`,
  isSelected = false,
  onSelect,
}: MovieCardProps) {
  const isUpcoming = movie.status === "Upcoming";
  const slotNumber = String(index + 1).padStart(2, "0");
  const overlayGradient =
    VARIANT_GRADIENTS[movie.placeholderVariant ?? "warm"];

  const cardInner = (
    <>
      {/* 2:3 Poster Frame */}
      <div
        className={`relative aspect-[2/3] w-full overflow-hidden border bg-[#141414] transition-colors duration-500 ${
          isSelected
            ? "border-[#C5A36A]"
            : "border-white/[0.08] group-hover:border-[#C5A36A]/50"
        }`}
      >
        <Image
          src={movie.posterSrc}
          alt={movie.posterAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] ${
            movie.placeholderVariant === "deep"
              ? "brightness-90 contrast-110"
              : movie.placeholderVariant === "horizon"
                ? "brightness-95 rotate-180"
                : ""
          }`}
        />

        {/* Atmospheric vignette */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${overlayGradient}`}
        />

        {/* Subtle inner architectural frame */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-3 border transition-colors duration-500 ${
            isSelected
              ? "border-[#C5A36A]/45"
              : "border-white/[0.06] group-hover:border-[#C5A36A]/25"
          }`}
        />

        {/* Top-left Status Badge */}
        <div className="absolute left-5 top-5 z-10">
          <span
            className={`inline-flex items-center gap-2 border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.24em] backdrop-blur-md transition-colors duration-300 ${
              isUpcoming
                ? "border-[#C5A36A]/50 bg-[#080808]/80 text-[#C5A36A]"
                : "border-white/20 bg-[#080808]/80 text-[#F5F2EC]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                isUpcoming ? "bg-[#C5A36A]" : "bg-[#F5F2EC]/80"
              }`}
            />
            {movie.status}
          </span>
        </div>

        {/* Clearly labelled placeholder artwork overlay (auto-hidden when real poster is supplied) */}
        {movie.isPlaceholder && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#C5A36A]/85">
              Slot {slotNumber}
            </span>
            <div
              aria-hidden="true"
              className="my-4 h-px w-10 bg-[#C5A36A]/45 transition-all duration-500 group-hover:w-16 group-hover:bg-[#C5A36A]"
            />
            <p className="font-display text-xl italic tracking-[0.04em] text-[#F5F2EC]/90 sm:text-2xl">
              Poster Placeholder
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.26em] text-[#A19E95]/85">
              2:3 Key Art Asset
            </p>
          </div>
        )}
      </div>

      {/* Movie Metadata */}
      <div
        className={`mt-5 flex items-baseline justify-between gap-4 border-b pb-4 transition-colors duration-500 ${
          isSelected
            ? "border-[#C5A36A]/60"
            : "border-white/[0.07] group-hover:border-[#C5A36A]/35"
        }`}
      >
        <div className="min-w-0">
          <h3
            className={`truncate font-display text-2xl font-normal tracking-[0.02em] transition-colors duration-300 ${
              isSelected
                ? "text-[#C5A36A]"
                : "text-[#F5F2EC] group-hover:text-[#C5A36A]"
            }`}
          >
            {movie.title}
          </h3>
          <p className="mt-1.5 text-xs font-light uppercase tracking-[0.2em] text-[#A19E95]">
            {movie.releaseYear}
          </p>
        </div>
        <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-[#6E6B63] transition-colors duration-300 group-hover:text-[#C5A36A]">
          View →
        </span>
      </div>
    </>
  );

  if (onSelect) {
    return (
      <article className="group flex flex-col">
        <button
          type="button"
          onClick={() => onSelect(movie)}
          aria-label={`Inspect ${movie.title}`}
          className="flex w-full flex-col text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A36A]"
        >
          {cardInner}
        </button>
      </article>
    );
  }

  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        aria-label={`Open ${movie.title} on the Movies page`}
        className="flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A36A]"
      >
        {cardInner}
      </Link>
    </article>
  );
}
