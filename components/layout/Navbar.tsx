import Link from "next/link";
import type { NavItem } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";

type NavbarProps = {
  name: string;
  items: NavItem[];
};

export function Navbar({ name, items }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-bg">
      <nav
        aria-label="Main"
        className="relative mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-4"
      >
        <Link
          href="/"
          aria-label={`${name}, home`}
          className="flex min-h-11 items-center rounded-neu font-extrabold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="hidden text-xl md:inline">{name}</span>
          <span className="flex size-12 items-center justify-center rounded-full font-mono shadow-raised md:hidden">
            YE
          </span>
        </Link>

        <ul className="hidden items-center gap-2 md:flex">
          {items.map((item) => (
            <li key={item.href}>
              <NavLink href={item.href}>{item.label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <MobileMenu items={items} />
        </div>
      </nav>
    </header>
  );
}
