"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { MOVIES, type MovieItem, type MovieStatus } from "@/data/movies";
import { MovieCard } from "./MovieCard";
import { Reveal } from "./Reveal";

type FilterOption = "All" | MovieStatus;

const FILTER_OPTIONS: FilterOption[] = ["All", "Released", "Upcoming"];

export function MoviesCatalogueView() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filmParam = searchParams.get("film");
  const selectedMovie =
    MOVIES.find((movie) => movie.id === filmParam) ?? MOVIES[0];

  const filteredMovies =
    activeFilter === "All"
      ? MOVIES
      : MOVIES.filter((movie) => movie.status === activeFilter);

  const counts: Record<FilterOption, number> = {
    All: MOVIES.length,
    Released: MOVIES.filter((m) => m.status === "Released").length,
    Upcoming: MOVIES.filter((m) => m.status === "Upcoming").length,
  };

  const handleSelectMovie = (movie: MovieItem) => {
    router.replace(`/movies?film=${movie.id}`, { scroll: false });
    const spotlight = document.getElementById("selected-film");
    if (spotlight) {
      spotlight.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isUpcoming = selectedMovie.status === "Upcoming";
  const selectedIndex = MOVIES.findIndex((m) => m.id === selectedMovie.id);
  const selectedSlot = String(selectedIndex + 1).padStart(2, "0");

  return (
    <div className="bg-[#080808] pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Top Breadcrumb & Page Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/#home"
              className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#A19E95] transition-colors duration-300 hover:text-[#C5A36A]"
            >
              <span aria-hidden="true">←</span>
              <span>Back to Studio Home</span>
            </Link>
            <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.32em] text-[#C5A36A]">
              Fortune Cinemas Slate
            </p>
            <h1 className="mt-3 font-display text-4xl font-normal tracking-[0.03em] text-[#F5F2EC] sm:text-6xl">
              Our Movies
            </h1>
          </div>

          <p className="max-w-md text-sm font-light leading-relaxed text-[#A19E95]">
            Explore released and upcoming titles from Fortune Cinemas. All
            unprovided titles, poster artwork, and film credits are clearly
            marked as placeholders.
          </p>
        </div>

        {/* Selected Film Spotlight */}
        <section
          id="selected-film"
          aria-labelledby="selected-film-heading"
          className="scroll-mt-28 py-14 sm:py-16"
        >
          <div className="grid grid-cols-1 items-center gap-10 border border-white/[0.08] bg-[#141414]/70 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-12">
            {/* Poster Frame */}
            <div className="lg:col-span-4">
              <div className="relative mx-auto aspect-[2/3] w-full max-w-xs overflow-hidden border border-white/[0.1] bg-[#080808] lg:max-w-none">
                <Image
                  src={selectedMovie.posterSrc}
                  alt={selectedMovie.posterAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 28vw"
                  className={`object-cover object-center ${
                    selectedMovie.placeholderVariant === "deep"
                      ? "brightness-90 contrast-110"
                      : selectedMovie.placeholderVariant === "horizon"
                        ? "brightness-95 rotate-180"
                        : ""
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[#080808]/20 to-[#080808]/90"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#C5A36A]/25"
                />

                {selectedMovie.isPlaceholder && (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    <span className="text-[10px] font-medium uppercase tracking-[0.32em] text-[#C5A36A]/90">
                      Slot {selectedSlot}
                    </span>
                    <div
                      aria-hidden="true"
                      className="my-4 h-px w-12 bg-[#C5A36A]/50"
                    />
                    <p className="font-display text-2xl italic tracking-[0.04em] text-[#F5F2EC]/90">
                      Poster Placeholder
                    </p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.26em] text-[#A19E95]">
                      2:3 Key Art Asset
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Film Details */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-4">
                <span
                  className={`inline-flex items-center gap-2 border px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.24em] ${
                    isUpcoming
                      ? "border-[#C5A36A]/50 bg-[#080808] text-[#C5A36A]"
                      : "border-white/20 bg-[#080808] text-[#F5F2EC]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isUpcoming ? "bg-[#C5A36A]" : "bg-[#F5F2EC]"
                    }`}
                  />
                  {selectedMovie.status}
                </span>
                <span className="text-xs font-light uppercase tracking-[0.22em] text-[#A19E95]">
                  {selectedMovie.releaseYear}
                </span>
              </div>

              <h2
                id="selected-film-heading"
                className="mt-6 font-display text-3xl font-normal tracking-[0.02em] text-[#F5F2EC] sm:text-5xl"
              >
                {selectedMovie.title}
              </h2>

              <div
                aria-hidden="true"
                className="my-6 h-px w-14 bg-[#C5A36A]/65"
              />

              <p className="max-w-2xl text-base font-light leading-[1.85] text-[#D8D3C8]">
                {selectedMovie.synopsis}
              </p>

              <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C5A36A]">
                    Studio Role
                  </dt>
                  <dd className="mt-2 text-sm font-light text-[#A19E95]">
                    {selectedMovie.studioRole}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C5A36A]">
                    Director
                  </dt>
                  <dd className="mt-2 text-sm font-light text-[#A19E95]">
                    {selectedMovie.director}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C5A36A]">
                    Format
                  </dt>
                  <dd className="mt-2 text-sm font-light text-[#A19E95]">
                    {selectedMovie.format}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Full Browsable Catalogue Grid */}
        <section aria-labelledby="catalogue-grid-heading" className="pt-8">
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A36A]">
                All Titles
              </p>
              <h2
                id="catalogue-grid-heading"
                className="mt-2 font-display text-3xl font-normal tracking-[0.02em] text-[#F5F2EC] sm:text-4xl"
              >
                Browse Film Slate
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter movies by release status"
              className="flex items-center gap-6 sm:gap-8"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option)}
                    className={`group relative pb-2 text-xs font-medium uppercase tracking-[0.22em] transition-colors duration-300 focus:outline-none focus-visible:text-[#C5A36A] ${
                      isActive
                        ? "text-[#F5F2EC]"
                        : "text-[#6E6B63] hover:text-[#A19E95]"
                    }`}
                  >
                    <span>{option}</span>
                    <span className="ml-1.5 text-[10px] text-[#C5A36A]/75">
                      ({counts[option]})
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-px bg-[#C5A36A] transition-transform duration-300 origin-left ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
            {filteredMovies.map((movie, index) => (
              <Reveal key={movie.id} delayMs={(index % 3) * 70}>
                <MovieCard
                  movie={movie}
                  index={MOVIES.findIndex((m) => m.id === movie.id)}
                  isSelected={movie.id === selectedMovie.id}
                  onSelect={handleSelectMovie}
                />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
