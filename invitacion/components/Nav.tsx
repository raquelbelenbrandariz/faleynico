"use client";

import { useState } from "react";
import { NAV_LINKS, SECCIONES } from "@/lib/config";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const links = NAV_LINKS.filter((l) => SECCIONES[l.key]);

  return (
    <>
      <nav className="top">
        <a href="#inicio" className="nav-logo">Fale &amp; Nico · 2027</a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>
          ))}
        </ul>
        <button className={`hamburger${open ? " open" : ""}`} onClick={() => setOpen(!open)} aria-label="Menú" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-menu${open ? " open" : ""}`}>
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>{l.mobile ?? l.label}</a>
        ))}
      </div>
    </>
  );
}
