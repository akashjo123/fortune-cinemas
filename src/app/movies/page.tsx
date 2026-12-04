import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { MoviesCatalogueView } from "@/components/MoviesCatalogueView";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Our Movies | Fortune Cinemas",
  description:
    "Explore released and upcoming films produced and distributed by Fortune Cinemas.",
};

function MoviesCatalogueFallback() {
  return (
    <div className="min-h-[70vh] bg-[#080808] pt-36 pb-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <div className="h-8 w-44 bg-[#141414]" />
        <div className="mt-6 h-12 w-72 bg-[#141414]" />
        <div className="mt-14 h-96 w-full border border-white/[0.06] bg-[#141414]" />
      </div>
    </div>
  );
}

export default function MoviesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<MoviesCatalogueFallback />}>
          <MoviesCatalogueView />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
