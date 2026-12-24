"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NeuButton } from "@/components/ui/NeuButton";
import { CloseIcon, MenuIcon } from "@/components/ui/SocialIcon";
import type { NavItem } from "@/lib/site";
import { NavLink } from "./NavLink";

const PANEL_ID = "mobile-menu";

export function MobileMenu({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on any navigation (back button, logo, in-page links), not just the menu's own links.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <NeuButton
        ref={buttonRef}
        size="icon"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </NeuButton>

      <div
        id={PANEL_ID}
        hidden={!open}
        className="absolute inset-x-6 top-full z-40 mt-2 rounded-neu bg-surface p-4 shadow-raised"
      >
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item.href}>
              <NavLink href={item.href} onClick={close} className="block">
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
