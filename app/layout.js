import { Syne, Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Md. Sabbir Ahmed — Full-Stack Developer",
  description:
    "Full-Stack Developer skilled in MERN stack, REST APIs, OAuth, and competitive programming. 500+ DSA problems solved.",
  openGraph: {
    title: "Md. Sabbir Ahmed — Full-Stack Developer",
    description:
      "Full-Stack Developer skilled in MERN stack, REST APIs, OAuth, and competitive programming.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${outfit.variable} ${jetbrains.variable}`}>
      <body className="noise">{children}</body>
    </html>
  );
}
