import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKM Enterprises | Premium Construction",
  description: "Advanced engineering techniques and elegant construction by SKM Enterprises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark antialiased scroll-smooth">
      <body className="min-h-screen flex flex-col selection:bg-accent selection:text-white">
        {children}
      </body>
    </html>
  );
}
