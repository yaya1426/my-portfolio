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
  // Tying "open" to the pathname it was opened on closes the menu on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenOn(null);
      buttonRef.current?.focus();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpenOn(null);

  return (
    <div className="md:hidden">
      <NeuButton
        ref={buttonRef}
        size="icon"
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpenOn(open ? null : pathname)}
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
