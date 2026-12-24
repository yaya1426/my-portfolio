export type NavItem = {
  label: string;
  href: string;
};

const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export const siteConfig = {
  name: "Yahya ElAraby",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NEXT_PUBLIC_VERCEL_URL
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}`
      : "http://localhost:3000"),
  nav,
};
