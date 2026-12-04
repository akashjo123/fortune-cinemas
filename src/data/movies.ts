export type MovieStatus = "Released" | "Upcoming";

export interface MovieItem {
  id: string;
  /** Replace with the official film title */
  title: string;
  /** Replace with the official release year (e.g. "2026") */
  releaseYear: string;
  /** Release status badge shown on the poster card */
  status: MovieStatus;
  /** Replace with Production / Distribution role once confirmed */
  studioRole: string;
  /** Replace with official film synopsis once supplied */
  synopsis: string;
  /** Replace with director credit once supplied */
  director: string;
  /** Replace with genre / format details once supplied */
  format: string;
  /** Path to a 2:3 vertical poster image placed inside /public/images/ */
  posterSrc: string;
  /** Accessible description for the poster image */
  posterAlt: string;
  /** Set to false once final title and poster artwork are supplied */
  isPlaceholder: boolean;
  /** Subtle tonal angle offset for placeholder visual variety */
  placeholderVariant?: "warm" | "deep" | "horizon";
}

/**
 * Fortune Cinemas Film Catalogue
 *
 * Updating this list automatically updates both the homepage "Our Movies"
 * showcase and the dedicated /movies page.
 * Replace placeholder fields below with final titles, release years,
 * status ("Released" | "Upcoming"), and 2:3 poster assets in /public/images/.
 */
export const MOVIES: MovieItem[] = [
  {
    id: "placeholder-01",
    title: "Movie Title Placeholder 01",
    releaseYear: "Release Year Placeholder",
    status: "Released",
    studioRole: "Production / Distribution Role Placeholder",
    synopsis:
      "Official synopsis placeholder for Title 01. Replace this text with verified story details once film materials are finalized.",
    director: "Director Name Placeholder",
    format: "Feature Film · Format Placeholder",
    posterSrc: "/images/poster-placeholder.jpg",
    posterAlt: "Poster artwork placeholder for Movie Title Placeholder 01",
    isPlaceholder: true,
    placeholderVariant: "warm",
  },
  {
    id: "placeholder-02",
    title: "Movie Title Placeholder 02",
    releaseYear: "Release Year Placeholder",
    status: "Released",
    studioRole: "Production / Distribution Role Placeholder",
    synopsis:
      "Official synopsis placeholder for Title 02. Replace this text with verified story details once film materials are finalized.",
    director: "Director Name Placeholder",
    format: "Feature Film · Format Placeholder",
    posterSrc: "/images/poster-placeholder.jpg",
    posterAlt: "Poster artwork placeholder for Movie Title Placeholder 02",
    isPlaceholder: true,
    placeholderVariant: "deep",
  },
  {
    id: "placeholder-03",
    title: "Movie Title Placeholder 03",
    releaseYear: "Release Year Placeholder",
    status: "Upcoming",
    studioRole: "Production / Distribution Role Placeholder",
    synopsis:
      "Official synopsis placeholder for Title 03. Replace this text with verified story details once film materials are finalized.",
    director: "Director Name Placeholder",
    format: "Feature Film · Format Placeholder",
    posterSrc: "/images/poster-placeholder.jpg",
    posterAlt: "Poster artwork placeholder for Movie Title Placeholder 03",
    isPlaceholder: true,
    placeholderVariant: "horizon",
  },
  {
    id: "placeholder-04",
    title: "Movie Title Placeholder 04",
    releaseYear: "Release Year Placeholder",
    status: "Released",
    studioRole: "Production / Distribution Role Placeholder",
    synopsis:
      "Official synopsis placeholder for Title 04. Replace this text with verified story details once film materials are finalized.",
    director: "Director Name Placeholder",
    format: "Feature Film · Format Placeholder",
    posterSrc: "/images/poster-placeholder.jpg",
    posterAlt: "Poster artwork placeholder for Movie Title Placeholder 04",
    isPlaceholder: true,
    placeholderVariant: "deep",
  },
  {
    id: "placeholder-05",
    title: "Movie Title Placeholder 05",
    releaseYear: "Release Year Placeholder",
    status: "Upcoming",
    studioRole: "Production / Distribution Role Placeholder",
    synopsis:
      "Official synopsis placeholder for Title 05. Replace this text with verified story details once film materials are finalized.",
    director: "Director Name Placeholder",
    format: "Feature Film · Format Placeholder",
    posterSrc: "/images/poster-placeholder.jpg",
    posterAlt: "Poster artwork placeholder for Movie Title Placeholder 05",
    isPlaceholder: true,
    placeholderVariant: "warm",
  },
  {
    id: "placeholder-06",
    title: "Movie Title Placeholder 06",
    releaseYear: "Release Year Placeholder",
    status: "Upcoming",
    studioRole: "Production / Distribution Role Placeholder",
    synopsis:
      "Official synopsis placeholder for Title 06. Replace this text with verified story details once film materials are finalized.",
    director: "Director Name Placeholder",
    format: "Feature Film · Format Placeholder",
    posterSrc: "/images/poster-placeholder.jpg",
    posterAlt: "Poster artwork placeholder for Movie Title Placeholder 06",
    isPlaceholder: true,
    placeholderVariant: "horizon",
  },
];
