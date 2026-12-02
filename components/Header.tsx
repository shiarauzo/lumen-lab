"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { MailLink } from "@/components/ContactLinks";
import { Logo } from "@/components/Logo";
import { ModeSwitcher } from "@/components/ModeSwitcher";
import { ReadingSize } from "@/components/ReadingSize";

const NAV = [
  { href: "/articulos", label: "Artículos" },
  { href: "/noticias", label: "Noticias" },
  { href: "/acerca", label: "Acerca de" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pathForMenu, setPathForMenu] = useState(pathname);
  const menuId = useId();

  if (pathForMenu !== pathname) {
    setPathForMenu(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header-row">
        <Logo />
        <nav className="nav-desktop chrome" aria-label="Principal">
          {NAV.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="header-tools">
          <ReadingSize />
          <button
            type="button"
            className="menu-toggle chrome pressable"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>
      <div className="header-modes">
        <ModeSwitcher />
      </div>
      <nav
        id={menuId}
        className="nav-mobile chrome"
        data-open={open}
        aria-label="Principal"
        aria-hidden={!open}
        inert={!open}
      >
        {NAV.map((item) => {
          const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              {item.label}
            </Link>
          );
        })}
        <MailLink
          className="nav-mail"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          Sugiere un tema
        </MailLink>
      </nav>
    </header>
  );
}
