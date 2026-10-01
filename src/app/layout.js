import { Inter, Outfit, Bebas_Neue } from "next/font/google";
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

const bebas = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "KIDOSKIEE ★ PHANTOM AMV EDITOR",
  description:
    "Portfolio of KID — AMV Editor & Motion Designer. Stealing hearts with cinematic Anime Music Videos and high-octane motion graphics.",
  keywords: ["AMV Editor", "Motion Designer", "Persona 5", "Anime Music Video", "Video Editing", "Motion Graphics"],
  openGraph: {
    title: "KIDOSKIEE ★ PHANTOM AMV EDITOR",
    description: "Cinematic Anime Music Videos, motion graphics, and visual effects that steal hearts.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} ${bebas.variable}`}
      style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
    >
      <body className="bg-p5-theme h-screen flex flex-col relative overflow-hidden text-white">
        {children}
      </body>
    </html>
  );
}


