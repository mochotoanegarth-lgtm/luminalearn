import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-fredoka" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], display: "swap", variable: "--font-nunito" });
import "./globals.css";
import "./animations.css";

export const metadata: Metadata = {
  title: "LuminaLearn | Where Learning Shines Bright",
  description: "A joyful CAPS-aligned learning space for Grade R to Grade 7.",
  applicationName: "LuminaLearn",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${fredoka.variable} ${nunito.variable}`}>{children}</body></html>;
}
