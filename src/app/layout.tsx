import type { Metadata } from "next";
import { Anton, Caveat, JetBrains_Mono, League_Spartan } from "next/font/google";
import localFont from "next/font/local";

import { AppMotionProviders } from "@/components/AppMotionProviders";
import { AtmosphericBackground } from "@/components/AtmosphericBackground";
import { ThemeProvider } from "@/components/theme-provider";
import { profile } from "@/data/portfolio";

import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league-spartan",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-caveat",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const glacialIndifference = localFont({
  src: [
    {
      path: "../fonts/GlacialIndifference-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/GlacialIndifference-Italic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../fonts/GlacialIndifference-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-glacial-indifference",
  display: "swap",
});

const description = profile.valueProposition;

export const metadata: Metadata = {
  title: `${profile.shortName} — iOS Developer`,
  description,
  openGraph: {
    title: `${profile.name} — iOS Developer`,
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${anton.variable} ${leagueSpartan.variable} ${caveat.variable} ${jetbrainsMono.variable} ${glacialIndifference.variable} h-full antialiased`}
    >
      <body className="relative min-h-full">
        <ThemeProvider>
          <AtmosphericBackground />
          <AppMotionProviders>{children}</AppMotionProviders>
        </ThemeProvider>
      </body>
    </html>
  );
}
