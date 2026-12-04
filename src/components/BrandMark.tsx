import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  size?: "sm" | "md";
  href?: string;
}

export function BrandMark({ size = "md", href = "/#home" }: BrandMarkProps) {
  const iconSize = size === "sm" ? "h-9 w-auto" : "h-11 w-auto";
  const textSize = size === "sm" ? "text-xs sm:text-sm" : "text-sm sm:text-base";

  return (
    <Link
      href={href}
      aria-label="Fortune Cinemas — Home"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A36A]"
    >
      <Image
        src="/images/fortune-logo.png"
        alt="Fortune Cinemas logo"
        width={786}
        height={888}
        priority
        className={`${iconSize} shrink-0 object-contain transition-transform duration-500 ease-out group-hover:scale-105`}
      />
      <span
        className={`${textSize} font-sans font-medium uppercase tracking-[0.26em] text-[#F5F2EC] transition-colors duration-300 group-hover:text-[#C5A36A]`}
      >
        Fortune Cinemas
      </span>
    </Link>
  );
}
