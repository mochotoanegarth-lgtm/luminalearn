import type { Metadata } from "next";
import "./globals.css";
import "./animations.css";

export const metadata: Metadata = {
  title: "LuminaLearn | Where Learning Shines Bright",
  description: "A joyful CAPS-aligned learning space for Grade R to Grade 7.",
  applicationName: "LuminaLearn",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
