"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function MobileMenu({ links }: { links: readonly { href: string; label: string }[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(width > 760px)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeMenu() {
    dialogRef.current?.close();
  }

  return (
    <>
      <button type="button" className="button button-outline mobile-menu-trigger" aria-haspopup="dialog" aria-controls="mobile-menu" aria-expanded={open} onClick={openMenu}>
        <Menu size={19} aria-hidden="true" /> Menu
      </button>
      <dialog id="mobile-menu" ref={dialogRef} className="mobile-drawer" aria-labelledby="mobile-menu-title" onClose={() => setOpen(false)} onClick={(event) => {
        if (event.target === event.currentTarget) closeMenu();
      }}>
        <div className="mobile-drawer-content">
          <div className="mobile-drawer-header">
            <h2 id="mobile-menu-title">Menu</h2>
            <button type="button" className="button button-outline mobile-menu-close" aria-label="Close menu" onClick={closeMenu}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <nav className="mobile-drawer-links" aria-label="Mobile navigation">
            {links.map(({ href, label }) => (
              <a href={href} key={href} onClick={closeMenu}>{label}<ArrowUpRight size={18} aria-hidden="true" /></a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
