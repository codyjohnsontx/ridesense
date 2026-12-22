import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RideSense",
  description: "Multi-source cycling training insights from Strava and uploaded ride files."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-background text-foreground">{children}</body>
    </html>
  );
}
