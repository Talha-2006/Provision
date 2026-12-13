"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = [
  { href: "/", label: "Research" },
  { href: "/sources", label: "Sources" },
  { href: "/about", label: "About" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <Link className="brand" href="/" aria-label="Provision home">
          <Image src="/icon.svg" width={35} height={35} alt="" unoptimized />
          Provision
        </Link>
        <nav aria-label="Main">
          {pages.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <span className="country">
          <Image
            src="/canada-flag.svg"
            width={22}
            height={11}
            alt=""
            unoptimized
          />
          Canada
        </span>
      </div>
    </header>
  );
}
