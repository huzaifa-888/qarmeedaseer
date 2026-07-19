import Link from "next/link";

const links = [
  { href: "#home", label: "الرئيسية" },
  { href: "#about", label: "من نحن" },
  { href: "#services", label: "خدماتنا" },
  { href: "#gallery", label: "أعمالنا" },
  { href: "#contact", label: "تواصل معنا" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-night/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="#home" className="flex items-center gap-2">
          <span className="font-display text-lg font-extrabold text-sand-pale sm:text-xl">
            قرميد <span className="text-clay-light">و</span> مظلات
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-sand/90 transition hover:text-clay-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/booking"
          className="rounded-full bg-clay px-5 py-2.5 text-sm font-bold text-sand-pale shadow-lg shadow-clay/20 transition hover:bg-clay-light"
        >
          احجز الآن
        </a>
      </div>
    </header>
  );
}
