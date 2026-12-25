import type { Metadata } from "next";
import "./globals.css";
import "./intro-animation.css";

export const metadata: Metadata = {
  title: "Lakshitha Samaranayaka | Full Stack Developer",
  description: "Portfolio of Lakshitha Samaranayaka, a Full Stack Developer from Sri Lanka.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}