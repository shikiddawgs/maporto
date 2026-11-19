import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "KIDOSKIEE — AMV Editor & Motion Designer",
  description:
    "Portfolio of KIDOSKIEE — AMV editor and motion designer crafting clean edits, visual effects, and After Effects project packs.",
  keywords: [
    "AMV Editor",
    "Motion Designer",
    "After Effects",
    "Project Pack",
    "Anime Music Video",
    "Video Editing",
  ],
  openGraph: {
    title: "KIDOSKIEE — AMV Editor & Motion Designer",
    description:
      "Clean anime music videos, kinetic motion design, and downloadable After Effects project files.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} scroll-smooth`}
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", var(--font-inter), "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <body className="min-h-screen bg-white text-[#1d1d1f] antialiased selection:bg-[#1d1d1f] selection:text-white">
        {children}
      </body>
    </html>
  );
}
