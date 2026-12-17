import type { Metadata } from "next";
import "./globals.css";
import { GlobalChrome } from "../components/site-chrome";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://lusumpuko.com",
  ),
  title: "Lusumbuko Women's Club",
  description:
    "Meet Lusumbuko Women's Club in Victoria Falls. Discover traditional food, culture, community work, and ways to visit or support the women.",
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/lwc-favicon.png", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.ico",
    apple: "/lwc-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-[#f7f0e8] text-[#2f241d]">
        <div className="flex min-h-screen flex-col pb-28 md:pb-0">
          <div className="flex-1">{children}</div>
        </div>
        <GlobalChrome />
      </body>
    </html>
  );
}
