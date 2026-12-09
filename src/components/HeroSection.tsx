import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Fortune Cinemas Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#080808] pt-48 pb-24 sm:pt-56 md:py-0"
    >
      {/* Atmospheric cinema backdrop: framed on mobile to preserve projector & beam, full-bleed on desktop */}
      <div className="animate-hero-backdrop pointer-events-none absolute inset-x-0 top-14 aspect-[6/5] overflow-hidden sm:top-10 md:inset-0 md:aspect-auto">
        <Image
          src="/images/hero-cinema.jpg"
          alt="Dark cinema soundstage illuminated by a warm golden projection beam"
          fill
          preload
          sizes="(max-width: 767px) 160vw, 100vw"
          className="object-cover object-[16%_25%] md:object-center"
        />

        {/* Mobile edge dissolves so the framed soundstage melts seamlessly into #080808 */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#080808] to-transparent md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-transparent md:hidden"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080808]/55 via-transparent to-[#080808]/55 md:hidden"
        />
      </div>

      {/* Desktop editorial vignette & seamless bottom transition into #080808 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-b from-[#080808]/75 via-[#080808]/45 to-[#080808] md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_at_center,transparent_25%,#080808_92%)] opacity-80 md:block"
      />

      {/* Centerpiece hero typography */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center sm:px-10">
        <p
          style={{ animationDelay: "120ms" }}
          className="animate-hero-fade mb-4 text-[11px] font-medium uppercase tracking-[0.34em] text-[#C5A36A] sm:mb-6 sm:text-xs sm:tracking-[0.38em]"
        >
          Film Production &amp; Distribution
        </p>

        <h1
          style={{ animationDelay: "260ms" }}
          className="animate-hero-fade font-display text-[2.75rem] leading-[1.06] font-normal tracking-[0.06em] text-[#F5F2EC] sm:text-7xl md:text-8xl"
        >
          Fortune Cinemas
        </h1>

        <div
          aria-hidden="true"
          style={{ animationDelay: "420ms" }}
          className="animate-hero-line my-5 h-px w-20 bg-gradient-to-r from-transparent via-[#C5A36A] to-transparent sm:my-7"
        />

        <p
          style={{ animationDelay: "520ms" }}
          className="animate-hero-fade font-display text-xl italic tracking-[0.04em] text-[#D8D3C8] sm:text-2xl md:text-[1.75rem]"
        >
          “Bringing Stories to Life.”
        </p>

        <div
          style={{ animationDelay: "680ms" }}
          className="animate-hero-fade mt-9 sm:mt-12"
        >
          <Link
            href="/movies"
            className="group inline-flex items-center gap-4 border border-[#C5A36A]/55 bg-[#080808]/55 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-[#F5F2EC] backdrop-blur-sm transition-all duration-500 hover:border-[#C5A36A] hover:bg-[#C5A36A] hover:text-[#080808] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A36A] sm:px-8 sm:py-4"
          >
            <span>Explore Our Movies</span>
            <svg
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            >
              <path
                d="M4 10H16M16 10L11.5 5.5M16 10L11.5 14.5"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="square"
              />
            </svg>
          </Link>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About Fortune Cinemas"
        style={{ animationDelay: "900ms" }}
        className="animate-hero-fade absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 text-[10px] uppercase tracking-[0.3em] text-[#A19E95] transition-colors hover:text-[#C5A36A] sm:bottom-8 sm:gap-3"
      >
        <span>Scroll</span>
        <span
          aria-hidden="true"
          className="h-7 w-px bg-gradient-to-b from-[#C5A36A]/80 to-transparent sm:h-8"
        />
      </a>
    </section>
  );
}
