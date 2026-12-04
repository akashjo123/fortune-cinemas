import Link from "next/link";
import { BrandMark } from "./BrandMark";

const SOCIAL_PLACEHOLDERS = [
  { name: "Instagram", label: "Instagram Placeholder" },
  { name: "X / Twitter", label: "X / Twitter Placeholder" },
  { name: "YouTube", label: "YouTube Placeholder" },
  { name: "LinkedIn", label: "LinkedIn Placeholder" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#141414] text-[#A19E95]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 lg:gap-10">
          {/* Brand & Tagline */}
          <div className="md:col-span-5">
            <BrandMark size="md" href="/#home" />
            <p className="mt-5 font-display text-lg italic tracking-[0.03em] text-[#D8D3C8]">
              “Bringing Stories to Life.”
            </p>
            <p className="mt-4 max-w-sm text-xs font-light leading-relaxed tracking-wide text-[#6E6B63]">
              Film Production &amp; Distribution Studio.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C5A36A]">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3 text-xs uppercase tracking-[0.18em]">
              <li>
                <Link
                  href="/#home"
                  className="transition-colors duration-300 hover:text-[#F5F2EC]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="transition-colors duration-300 hover:text-[#F5F2EC]"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/movies"
                  className="transition-colors duration-300 hover:text-[#F5F2EC]"
                >
                  Movies
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-3">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C5A36A]">
              Contact
            </h2>
            <ul className="mt-5 space-y-3 text-sm font-light text-[#A19E95]">
              <li>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6E6B63]">
                  Email
                </span>
                <a
                  href="mailto:fortunecinemas1@gmail.com"
                  className="text-[#F5F2EC] transition-colors duration-300 hover:text-[#C5A36A]"
                >
                  fortunecinemas1@gmail.com
                </a>
              </li>
              <li>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6E6B63]">
                  Telephone
                </span>
                <span>[Phone Number Placeholder]</span>
              </li>
              <li>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6E6B63]">
                  Office
                </span>
                <span>[Studio Address Placeholder]</span>
              </li>
            </ul>
          </div>

          {/* Social Media Placeholders */}
          <div id="footer-social-placeholder" className="md:col-span-2">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C5A36A]">
              Social Links
            </h2>
            <ul className="mt-5 space-y-3 text-xs tracking-[0.12em]">
              {SOCIAL_PLACEHOLDERS.map((social) => (
                <li key={social.name}>
                  <a
                    href="#footer-social-placeholder"
                    aria-label={`${social.label} — update with official URL`}
                    title="Placeholder link — replace with official social URL"
                    className="inline-flex items-center gap-2 text-[#A19E95] transition-colors duration-300 hover:text-[#C5A36A]"
                  >
                    <span>{social.name}</span>
                    <span className="text-[10px] text-[#6E6B63]">
                      [Placeholder]
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs font-light tracking-wide text-[#6E6B63] sm:flex-row sm:items-center">
          <p>© 2026 Fortune Cinemas. All rights reserved.</p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#6E6B63]">
            Film Production &amp; Distribution
          </p>
        </div>
      </div>
    </footer>
  );
}
