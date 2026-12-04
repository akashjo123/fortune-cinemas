import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Fortune Cinemas Hero"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#080808]"
    >
      {/* Full-bleed atmospheric cinema backdrop */}
      <div className="animate-hero-backdrop absolute inset-0">
        <Image
          src="/images/hero-cinema.jpg"
          alt="Dark cinema soundstage illuminated by a warm golden projection beam"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Editorial vignette & seamless bottom transition into #080808 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#080808]/75 via-[#080808]/45 to-[#080808]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#080808_92%)] opacity-80"
      />

      {/* Centerpiece hero typography */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center sm:px-10">
        <p
          style={{ animationDelay: "120ms" }}
          className="animate-hero-fade mb-6 text-[11px] font-medium uppercase tracking-[0.38em] text-[#C5A36A] sm:text-xs"
        >
          Film Production &amp; Distribution
        </p>

        <h1
          style={{ animationDelay: "260ms" }}
          className="animate-hero-fade font-display text-5xl font-normal tracking-[0.06em] text-[#F5F2EC] sm:text-7xl md:text-8xl"
        >
          Fortune Cinemas
        </h1>

        <div
          aria-hidden="true"
          style={{ animationDelay: "420ms" }}
          className="animate-hero-line my-7 h-px w-20 bg-gradient-to-r from-transparent via-[#C5A36A] to-transparent"
        />

        <p
          style={{ animationDelay: "520ms" }}
          className="animate-hero-fade font-display text-xl italic tracking-[0.04em] text-[#D8D3C8] sm:text-2xl md:text-[1.75rem]"
        >
          “Bringing Stories to Life.”
        </p>

        <div
          style={{ animationDelay: "680ms" }}
          className="animate-hero-fade mt-12"
        >
          <Link
            href="/movies"
            className="group inline-flex items-center gap-4 border border-[#C5A36A]/55 bg-[#080808]/55 px-8 py-4 text-xs font-medium uppercase tracking-[0.24em] text-[#F5F2EC] backdrop-blur-sm transition-all duration-500 hover:border-[#C5A36A] hover:bg-[#C5A36A] hover:text-[#080808] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A36A]"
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
        className="animate-hero-fade absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#A19E95] transition-colors hover:text-[#C5A36A]"
      >
        <span>Scroll</span>
        <span
          aria-hidden="true"
          className="h-8 w-px bg-gradient-to-b from-[#C5A36A]/80 to-transparent"
        />
      </a>
    </section>
  );
}
