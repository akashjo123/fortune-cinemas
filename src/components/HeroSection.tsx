import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Fortune Cinemas Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#080808] pt-20 pb-24 sm:pt-24 md:pb-24"
    >
      <h1 className="sr-only">
        Fortune Cinemas — Bringing Stories to Life. Where Stories Become Cinema.
      </h1>

      {/* Uncropped 16:9 studio banner preserving original artwork and quality across mobile & desktop */}
      <div className="animate-hero-backdrop relative z-10 w-full md:px-10">
        <div className="mx-auto aspect-video w-full max-w-[1152px] md:max-w-[min(1152px,117svh)]">
          <Image
            src="/images/hero-cinema.jpg"
            alt="Fortune Cinemas — Bringing Stories to Life. Where Stories Become Cinema."
            width={1024}
            height={576}
            preload
            unoptimized
            className="block h-full w-full object-contain"
          />
        </div>
      </div>

      {/* Explore Our Movies CTA */}
      <div
        style={{ animationDelay: "320ms" }}
        className="animate-hero-fade relative z-10 mt-8 px-6 text-center sm:mt-10"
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

      {/* Subtle scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About Fortune Cinemas"
        style={{ animationDelay: "600ms" }}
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
