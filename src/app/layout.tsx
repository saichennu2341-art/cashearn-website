import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import localFont from "next/font/local";
import "./globals.css";

const jakarta = localFont({
  src: "../../public/product/PlusJakartaSans.ttf",
  variable: "--font-cash",
  weight: "200 800",
  display: "swap",
});
export const metadata: Metadata = {
  title: {
    default: "CashEarn — Tasks, streaks and rewards for Android",
    template: "%s | CashEarn",
  },
  description:
    "Explore CashEarn for Android. Preview tasks, streaks and the rewards wallet, and check the app’s release status in India.",
  metadataBase: new URL("https://www.cashearn.co.in"),
};

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="CashEarn home">
      <Image
        src="/product/cash-earn.png"
        alt=""
        width={38}
        height={38}
        unoptimized
      />
      <span>CashEarn</span>
    </Link>
  );
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body>
        <a className="skip" href="#main-content">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap header-row">
            <Brand />
            <nav aria-label="Main navigation">
              <Link href="/#features">Features</Link>
              <Link href="/#how-it-works">How it works</Link>
              <Link href="/#questions">FAQ</Link>
            </nav>
            <Link className="status-link" href="/#availability">
              App status <ArrowUpRight size={16} />
            </Link>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="wrap footer-row">
            <Brand />
            <span className="region">Android · India</span>
            <nav aria-label="Legal">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/#availability">Release status</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
