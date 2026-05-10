import type { Metadata } from "next";
import { Great_Vibes, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Headline Frisør Narvik",
  description:
    "Kreativ, individuell behandling og velvære – hverdagsferie med god servering og rolig atmosfære. Bestill time på nett eller ring oss.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="no"
      className={`${montserrat.variable} ${playfair.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body
        className={`${montserrat.className} min-h-full bg-surface text-white`}
      >
        {children}
      </body>
    </html>
  );
}
