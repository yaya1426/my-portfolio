import type { Metadata } from "next";
import { themeScript } from "@/components/layout/theme-script";
import { fontMono, fontSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yahya — Portfolio",
  description: "Who I am, what I do, and the work I've done.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
