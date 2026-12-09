import Image from "next/image";
import { Reveal } from "./Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#080808] pt-10 pb-20 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial copy column */}
          <div className="lg:col-span-6 lg:pr-6">
            <Reveal>
              <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C5A36A]">
                Studio Profile
              </p>
              <h2
                id="about-heading"
                className="mt-4 font-display text-4xl font-normal tracking-[0.02em] text-[#F5F2EC] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
              >
                About Fortune Cinemas
              </h2>
              <div
                aria-hidden="true"
                className="mt-7 h-px w-14 bg-[#C5A36A]/70"
              />
            </Reveal>

            <Reveal delayMs={120}>
              <p className="mt-8 text-base font-light leading-[1.85] text-[#D8D3C8] sm:text-lg">
                Fortune Cinemas is an independent film production and
                distribution company dedicated to crafting distinctive motion
                pictures and connecting them with audiences across theatrical
                and curated exhibition platforms.
              </p>
              <p className="mt-6 text-base font-light leading-[1.85] text-[#A19E95]">
                Guided by a commitment to visual storytelling, creative
                collaboration, and refined presentation, we shepherd projects
                from development and production through thoughtful release and
                distribution—bringing stories to life with lasting cinematic
                presence.
              </p>
            </Reveal>

            <Reveal delayMs={220}>
              <div className="mt-12 grid grid-cols-1 gap-8 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A36A]">
                    Film Production
                  </h3>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-[#A19E95]">
                    Developing and producing cinema-driven narratives with an
                    emphasis on craft, atmosphere, and enduring artistic vision.
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A36A]">
                    Film Distribution
                  </h3>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-[#A19E95]">
                    Positioning and releasing motion pictures with care,
                    precision, and respect for the theatrical experience.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Editorial photography column */}
          <div className="lg:col-span-6">
            <Reveal delayMs={160}>
              <figure className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/[0.08] bg-[#141414]">
                  <Image
                    src="/images/about-studio.jpg"
                    alt="Cinema anamorphic camera lens and matte box lit in warm gold within a dark production studio"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 border border-[#C5A36A]/20"
                  />
                </div>
                <figcaption className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#6E6B63]">
                  <span>Production &amp; Distribution</span>
                  <span className="text-[#C5A36A]/80">Fortune Cinemas</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
