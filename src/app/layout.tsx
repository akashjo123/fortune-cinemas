import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fortune Cinemas | Bringing Stories to Life",
  description:
    "Fortune Cinemas is a film production and distribution company dedicated to bringing compelling stories to life.",
  keywords: [
    "Fortune Cinemas",
    "Film Production",
    "Film Distribution",
    "Cinema Studio",
    "Motion Pictures",
  ],
  openGraph: {
    title: "Fortune Cinemas | Bringing Stories to Life",
    description:
      "Fortune Cinemas is a film production and distribution company dedicated to bringing compelling stories to life.",
    type: "website",
    locale: "en_US",
    siteName: "Fortune Cinemas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fortune Cinemas | Bringing Stories to Life",
    description:
      "Fortune Cinemas is a film production and distribution company dedicated to bringing compelling stories to life.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#080808] text-[#F5F2EC] font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
