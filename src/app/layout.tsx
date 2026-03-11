import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

import NavLinks from "./nav-links";

import "./globals.css";
import styles from "./page.module.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Frontend Interview",
  description: "Technical Tasks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className={styles.page}>
          <main className={styles.main}>
            <nav className={styles.nav}>
              <Link href="/" className={styles.logoLink}>
                <Image
                  className={styles.logo}
                  src="/logo.svg"
                  alt="Evernest logo"
                  width={153}
                  height={22}
                  priority
                />
              </Link>
              <NavLinks />
            </nav>
            <div className={styles.scrollContainer}>{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
