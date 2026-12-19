"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface MobileMenuProps {
  links: readonly { href: string; label: string }[];
  focusClassName: string;
}

const menuId = "mobile-menu";

export function MobileMenu({ links, focusClassName }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    menuRef.current?.querySelector("a")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((isOpen) => !isOpen)}
        className={`${focusClassName} flex h-11 w-11 shrink-0 items-center justify-center`}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <ul
        ref={menuRef}
        id={menuId}
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 border-b border-black/10 bg-[var(--background)] px-6 py-2"
      >
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setOpen(false)}
              className={`${focusClassName} flex min-h-11 items-center hover:underline`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
