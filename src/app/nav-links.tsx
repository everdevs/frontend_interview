"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./page.module.css";
import { Fragment } from "react";

const links = [
  { href: "/data", label: "Data and UI" },
  { href: "/fibonacci", label: "Fibonacci Algorithm" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <div className={styles.navLinks}>
      {links.map((link, i) => (
        <Fragment key={link.href}>
          {i > 0 && <span key={`sep-${link.href}`}>|</span>}
          <Link
            href={link.href}
            className={
              pathname === link.href ? styles.navLinkActive : undefined
            }
          >
            {link.label}
          </Link>
        </Fragment>
      ))}
    </div>
  );
}
