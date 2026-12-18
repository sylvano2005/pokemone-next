"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const style = (href) =>
    pathname === href ? "navbar-btn active" : "navbar-btn";

  return (
    <nav className="navbar">
      <Link href="/" className="navbar-logo">
        Pokédex
      </Link>
      <div className="navbar-links">
        <Link href="/aimes" className={style("/aimes")}>
          Mes Pokémon aimés
        </Link>
        <Link href="/favoris" className={style("/favoris")}>
          Mes Favoris Pokemone
        </Link>
      </div>
    </nav>
  );
}
