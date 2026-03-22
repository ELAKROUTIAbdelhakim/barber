"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock3, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { SalonLocation } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type LocationsSectionProps = {
  locations: SalonLocation[];
};

export function LocationsSection({ locations }: LocationsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeLocation = locations[activeIndex];

  return (
    <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">
      <div className="space-y-6">
        <Badge variant="outline" className="text-primary">
          Nous retrouver
        </Badge>
        <h2 className="text-balance text-5xl leading-none text-foreground md:text-6xl">
          Des adresses claires, des horaires lisibles, un vrai point de repère.
        </h2>
        <p className="max-w-xl text-base leading-8 md:text-lg">
          Pour un barber, la question n’est pas seulement “réserver”, mais aussi
          “où venir, quand venir, et qui appeler”. Ici, tout est accessible en
          quelques secondes.
        </p>

        <div className="grid gap-3">
          {locations.map((location, index) => (
            <button
              key={location.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "rounded-[26px] border px-5 py-5 text-left transition-all",
                index === activeIndex
                  ? "border-primary/30 bg-primary/10"
                  : "border-white/8 bg-white/[0.03] hover:border-primary/18 hover:bg-white/[0.05]",
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg text-foreground">{location.name}</p>
                  <p className="text-sm">{location.area}</p>
                </div>
                <Badge variant={index === activeIndex ? "default" : "outline"}>
                  {index === activeIndex ? "Selectionne" : "Voir"}
                </Badge>
              </div>
              <p className="mt-4 text-sm leading-7">{location.address}</p>
            </button>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden rounded-[38px] border-primary/12">
        <CardContent className="grid gap-6 p-6 md:p-8">
          <div className="overflow-hidden rounded-[30px] border border-white/8 bg-black/20">
            <iframe
              key={activeLocation.mapQuery}
              title={`Carte ${activeLocation.name}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeLocation.mapQuery)}&z=15&output=embed`}
              className="h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <InfoLine
              icon={<MapPin className="mt-0.5 size-4 text-primary" />}
              label="Adresse"
              value={activeLocation.address}
            />
            <InfoLine
              icon={<Clock3 className="mt-0.5 size-4 text-primary" />}
              label="Horaires"
              value={activeLocation.hours}
            />
            <InfoLine
              icon={<Phone className="mt-0.5 size-4 text-primary" />}
              label="Telephone"
              value={
                <a href={`tel:${activeLocation.phone.replace(/\s+/g, "")}`} className="hover:text-primary">
                  {activeLocation.phone}
                </a>
              }
            />
            <InfoLine
              icon={<Navigation className="mt-0.5 size-4 text-primary" />}
              label="Acces"
              value={activeLocation.access}
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/reservation?location=${encodeURIComponent(activeLocation.name)}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-[#dcc29c]"
            >
              <Navigation className="size-4" />
              Réserver dans ce salon
            </Link>
            <Link
              href={`tel:${activeLocation.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/4 px-5 py-3 text-sm font-medium text-foreground hover:bg-white/8"
            >
              <Phone className="size-4" />
              Appeler le salon
            </Link>
            <Link
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeLocation.mapQuery)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/4 px-5 py-3 text-sm font-medium text-foreground hover:bg-white/8"
            >
              <ExternalLink className="size-4" />
              Ouvrir l’itineraire
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function InfoLine({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
      <p className="flex items-start gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
        {icon}
        <span>{label}</span>
      </p>
      <div className="mt-3 text-sm leading-7 text-foreground">{value}</div>
    </div>
  );
}
