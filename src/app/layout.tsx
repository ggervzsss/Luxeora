import type { Metadata } from "next";
import Prototype from "@/components/Prototype";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s · Luxeora",
    default: "Luxeora · Front Office Training",
  },
  description: "Luxeora front office training: lessons, a virtual hotel simulator, assessment and certificates.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- fonts named by the design system */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&display=swap"
        />
      </head>
      <body>
        {children}
        <Prototype />
      </body>
    </html>
  );
}
