import type { Metadata } from "next";
import "./globals.css";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Providers } from "./providers";
import logoImg from "@/assets/logo.png";

export const metadata: Metadata = {
  title: "Abhishek Verma · Code with Purpose",
  description: "Full stack web developer and AI enthusiast portfolio",
  icons: {
    icon: logoImg.src,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Averia+Serif+Libre:wght@400;700&family=Caveat:wght@500;700&family=Poppins:wght@300;400;500;600&display=swap"
        />
      </head>
      <body className="font-sans bg-cream text-ink antialiased transition-colors duration-500">
        <Providers>
          <ThemeSwitcher />
          <main className="min-h-screen">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
