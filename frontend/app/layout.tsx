
// File: app/layout.tsx
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Zerofalse — The Intent Firewall for AI-Native Software",
    description: "AI agents write code that looks correct. 45% of it has dangerous vulnerabilities. Zerofalse finds the 10% that kills you in production.",
      keywords: ["AI security", "code review", "vulnerability detection", "AI-generated code"]
      };

      export default function RootLayout({ children }: { children: React.ReactNode }) {
        return (
            <html lang="en" className="dark" suppressHydrationWarning>
                  <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans`}>
                          {children}
                                </body>
                                    </html>
                                      );
                                      }
                                      