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
  title: "Kidoskie — Portfolio",
  icons: {
    icon: "/kk-icon.png?v=2",
    shortcut: "/kk-icon.png?v=2",
    apple: "/kk-icon.png?v=2",
  },
  description:
    "Portfolio of KIDOSKIEE — AMV editor, Figma UI/UX & graphic designer, and web creator crafting clean edits, .aep project packs, and modern web interfaces.",
  keywords: [
    "AMV Editor",
    "Web Designer",
    "Figma",
    "UI/UX Design",
    "After Effects",
    "Project Pack",
    "Video Editing",
  ],
  openGraph: {
    title: "Kidoskie — Portfolio",
    description:
      "AMV edits, downloadable After Effects project files, Figma web design, and modern frontend builds.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable}`}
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
