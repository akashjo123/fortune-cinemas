"use client";

import Link from "next/link";
import { useState } from "react";
import { MOVIES, type MovieStatus } from "@/data/movies";
import { MovieCard } from "./MovieCard";
import { Reveal } from "./Reveal";

type FilterOption = "All" | MovieStatus;

const FILTER_OPTIONS: FilterOption[] = ["All", "Released", "Upcoming"];

export function MoviesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredMovies =
    activeFilter === "All"
      ? MOVIES
      : MOVIES.filter((movie) => movie.status === activeFilter);

  const counts: Record<FilterOption, number> = {
    All: MOVIES.length,
    Released: MOVIES.filter((m) => m.status === "Released").length,
    Upcoming: MOVIES.filter((m) => m.status === "Upcoming").length,
  };

  return (
    <section
      id="movies"
      aria-labelledby="movies-heading"
      className="relative border-t border-white/[0.06] bg-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        {/* Section Header + Filter Controls */}
        <Reveal>
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C5A36A]">
                Film Catalogue
              </p>
              <h2
                id="movies-heading"
                className="mt-4 font-display text-4xl font-normal tracking-[0.02em] text-[#F5F2EC] sm:text-5xl lg:text-[3.25rem]"
              >
                Our Movies
              </h2>
              <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[#A19E95] sm:text-base">
                Browse released and upcoming motion pictures. Select any film
                to view its full entry on the dedicated Movies page.
              </p>
            </div>

            {/* Minimal Status Filter */}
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
        </Reveal>

        {/* Poster Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {filteredMovies.map((movie, index) => (
            <Reveal key={movie.id} delayMs={(index % 3) * 90}>
              <MovieCard movie={movie} index={index} />
            </Reveal>
          ))}
        </div>

        {/* Dedicated Movies Page CTA */}
        <Reveal delayMs={150}>
          <div className="mt-16 flex justify-center border-t border-white/[0.06] pt-12">
            <Link
              href="/movies"
              className="group inline-flex items-center gap-3 border border-[#C5A36A]/45 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#F5F2EC] transition-all duration-400 hover:border-[#C5A36A] hover:bg-[#C5A36A] hover:text-[#080808] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A36A]"
            >
              <span>View Full Movies Catalogue</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
