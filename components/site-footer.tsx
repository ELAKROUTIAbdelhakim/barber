import Link from "next/link";
import { brand } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/6 py-10">
      <div className="container-shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <p className="font-serif text-2xl text-foreground">{brand.name}</p>
          <p className="max-w-sm text-sm leading-7">
            Une adresse pensée pour les hommes qui recherchent précision, calme et constance.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-muted-foreground">
          <p>{brand.address}</p>
          <p>{brand.phone}</p>
          <div className="flex gap-5">
            <Link href="/prestations" className="hover:text-foreground">
              Prestations
            </Link>
            <Link href="/reservation" className="hover:text-foreground">
              Réservation
            </Link>
            <Link href="/contact" className="hover:text-foreground">
              Contact
            </Link>
            <Link href="/admin" className="hover:text-foreground">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
