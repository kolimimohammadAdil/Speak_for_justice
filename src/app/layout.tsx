import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Police Complaint Platform",
  description: "An interactive, AI-driven platform for filling police complaints.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          <div className="container">
            <Navigation />
            <main style={{ marginTop: "2rem", minHeight: "80vh" }}>
              {children}
            </main>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
