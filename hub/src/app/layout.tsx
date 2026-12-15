import type { Metadata } from "next";
import Link from "next/link";
import { Big_Shoulders, Alegreya_Sans } from "next/font/google";
import { updatedAt } from "@/lib/data";
import "./globals.css";

const display = Big_Shoulders({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "800"] });
const body = Alegreya_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "700"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "Cursed Apple Field Guide", template: "%s | Cursed Apple Field Guide" },
  description: "A plain-language Deadlock guide: heroes, builds, souls, the map and what to do at every stage of the game.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const updated = new Date(updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="wordmark">
            <span className="wordmark-main">Cursed Apple</span>
            <span className="wordmark-sub">Field Guide</span>
          </Link>
          <nav aria-label="Main">
            <Link href="/guide/">How it works</Link>
            <Link href="/#heroes">Heroes</Link>
            <Link href="/items/">Items</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>
            Stats and builds refresh automatically from the community{" "}
            <a href="https://deadlock-api.com/">Deadlock API</a>. Stats refreshed {updated}. Guides written for the 11-30-2026 patch.
          </p>
          <p>A fan project. Not affiliated with or endorsed by Valve. Deadlock and its art belong to Valve.</p>
        </footer>
      </body>
    </html>
  );
}
