"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { MailLink } from "@/components/ContactLinks";
import { Logo } from "@/components/Logo";
import { ModeSwitcher } from "@/components/ModeSwitcher";
import { ReadingSize } from "@/components/ReadingSize";
import { SECTIONS } from "@/lib/sections";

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

  function isCurrent(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-header">
      <div className="site-header-row">
        <Logo />
        <nav className="nav-desktop chrome" aria-label="Principal">
          {SECTIONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              title={item.label}
              aria-label={item.label}
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              {item.short}
            </Link>
          ))}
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
        {SECTIONS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isCurrent(item.href) ? "page" : undefined}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/acerca"
          aria-current={isCurrent("/acerca") ? "page" : undefined}
          onClick={() => setOpen(false)}
          tabIndex={open ? 0 : -1}
        >
          Acerca de
        </Link>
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
