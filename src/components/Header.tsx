"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = ["Projects", "Experience", "Skills", "Education"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <nav className="wrap" aria-label="Main">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <svg width="34" height="32" viewBox="0 0 34 32" aria-hidden="true">
            <path fill="currentColor" d="M0 26 11 6h7L7 26zm10 0L21 6h7L17 26zm10 0 7-13 7 13Z"/>
          </svg>
          Sai P.
        </a>
        <button ref={toggle} className="toggle" aria-expanded={open} aria-controls="links"
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
        <div id="links" data-open={open}>
          {links.map(label => (
            <a key={label} href={"#" + label.toLowerCase()} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
        <a className="pill" href="#contact" onClick={() => setOpen(false)}>
          Get in touch <ArrowUpRight size={17}/>
        </a>
      </nav>
    </header>
  );
}
