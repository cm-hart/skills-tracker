import type { Metadata } from "next";
import { Fraunces, Work_Sans, Space_Mono } from "next/font/google";
import { SkipLink } from "@/components/layout/SkipLink";
import "@/styles/globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Skills Learning Tracker",
    template: "%s — Skills Learning Tracker",
  },
  description:
    "A personal practice tracker — log sessions, track streaks, and visualize your consistency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} ${spaceMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col bg-bg-primary text-text-primary">
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
