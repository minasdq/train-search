import type { PropsWithChildren } from "react";
import type { Metadata } from "next";
import "../assets/styles/globals.css";
import ThemeProvider from "../components/ThemeProvider";
import fa from "./(home)/constants/fa";

export const metadata: Metadata = {
  title: fa.meta.title,
  description: fa.meta.description,
  icons: {
    icon: [
      { url: "/icons/favicon.ico" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

const RootLayout = ({ children }: PropsWithChildren) => (
  <html lang="fa" dir="rtl" suppressHydrationWarning>
    <body
      className="bg-canvas font-sans text-ink antialiased"
      suppressHydrationWarning
    >
      <ThemeProvider>{children}</ThemeProvider>
    </body>
  </html>
);

export default RootLayout;
