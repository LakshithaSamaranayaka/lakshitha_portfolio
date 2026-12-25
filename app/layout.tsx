import type { Metadata } from "next";
import "./globals.css";
import "./intro-animation.css";

export const metadata: Metadata = {
  title: "Lakshitha Samaranayaka | Full Stack Developer",
  description: "Portfolio of Lakshitha Samaranayaka, a Full Stack Developer from Sri Lanka.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('portfolio-theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}