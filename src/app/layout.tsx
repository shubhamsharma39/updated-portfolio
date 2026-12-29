import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata: Metadata = {
  title: "Shubham Sharma | DevOps & Cloud Engineer",
  description:
    "DevOps Engineer in Noida building reliable AWS and Azure infrastructure, automated CI/CD pipelines, and containerized applications. Explore my experience and personal projects.",
  openGraph: {
    title: "Shubham Sharma · DevOps & Cloud Engineer",
    description:
      "Practical cloud engineering. Automated delivery. Measurable impact.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Shubham Sharma · DevOps & Cloud Engineer",
    description: "AWS, Azure, CI/CD, and Infrastructure as Code.",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <Link href="/#about" className="brand">
              shubham<span className="brand-suffix">.ops</span>
            </Link>
            <p>© {new Date().getFullYear()} Shubham Sharma</p>
            <Link href="/#about">Back to top</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
