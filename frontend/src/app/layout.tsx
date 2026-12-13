import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { Analytics } from "@vercel/analytics/next";
import Navigation from "./navigation";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/source-serif-4/standard.css";
import "@fontsource-variable/source-serif-4/standard-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Provision | Canadian Startup Compliance",
  description:
    "Citation-grounded compliance research for Canadian startup founders.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA">
      <body>
        <Navigation />
        {children}
        <footer>
          <div className="wrap footer-content">
            <p>
              <Info size={16} />
              General information only. Consult a lawyer or accountant for
              advice.
            </p>
            <Link href="/about#limitations">Disclaimer</Link>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
