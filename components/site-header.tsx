import Link from "next/link";
import { brand } from "@/lib/site-data";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#maison", label: "Maison" },
  { href: "/prestations", label: "Prestations" },
  { href: "/reservation", label: "Réservation" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/6 bg-black/45 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex flex-col">
          <span className="font-serif text-2xl leading-none text-foreground">
            {brand.name}
          </span>
          <span className="text-[10px] uppercase tracking-[0.32em] text-primary/80">
            Barber shop premium
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/reservation"
          className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
        >
          Réserver
        </Link>
      </div>
    </header>
  );
}
