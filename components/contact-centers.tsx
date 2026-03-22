"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Clock3,
  ExternalLink,
  MapPin,
  Phone,
  TrainFront,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { SalonLocation } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type ContactCentersProps = {
  locations: SalonLocation[];
};

export function ContactCenters({ locations }: ContactCentersProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeLocation = useMemo(() => locations[activeIndex], [activeIndex, locations]);

  return (
    <div className="grid gap-8 xl:grid-cols-[0.94fr_1.06fr]">
      <div className="space-y-5">
        <Badge variant="outline" className="text-primary">
          Tous les centres
        </Badge>

        <div className="space-y-3">
          <h2 className="text-balance text-4xl leading-none text-foreground md:text-5xl">
            Choisir le salon le plus simple d’accès, puis agir immédiatement.
          </h2>
          <p className="max-w-xl text-base leading-8">
            Le client doit pouvoir comparer les adresses, appeler, ouvrir la carte
            ou réserver sans chercher l’information.
          </p>
        </div>

        <div className="grid gap-3">
          {locations.map((location, index) => (
            <div
              key={location.name}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveIndex(index);
                }
              }}
              role="button"
              tabIndex={0}
              className={cn(
                "rounded-[28px] border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                index === activeIndex
                  ? "border-primary/30 bg-primary/10 shadow-[0_24px_80px_-48px_rgba(222,194,149,0.45)]"
                  : "border-white/8 bg-white/[0.03] hover:border-primary/18 hover:bg-white/[0.05]",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xl text-foreground">{location.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{location.area}</p>
                </div>
                <Badge variant={index === activeIndex ? "default" : "outline"}>
                  {index === activeIndex ? "Sur la carte" : "Afficher"}
                </Badge>
              </div>

              <div className="mt-4 grid gap-3 text-sm leading-7 md:grid-cols-2">
                <p>{location.address}</p>
                <p>{location.hours}</p>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Button asChild size="sm">
                  <Link href={`/reservation?location=${encodeURIComponent(location.name)}`}>
                    Réserver
                  </Link>
                </Button>
                <Button asChild size="sm" variant="secondary">
                  <a href={`tel:${location.phone.replace(/\s+/g, "")}`}>Appeler</a>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  className="justify-start px-0 text-primary hover:bg-transparent hover:text-primary/80"
                  onClick={(event) => {
                    event.stopPropagation();
                    setActiveIndex(index);
                  }}
                >
                  Voir sur la carte
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden rounded-[38px] border-primary/12">
        <CardContent className="p-0">
          <div className="relative overflow-hidden border-b border-white/8">
            <iframe
              key={activeLocation.mapQuery}
              title={`Carte ${activeLocation.name}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(activeLocation.mapQuery)}&z=15&output=embed`}
              className="h-[420px] w-full md:h-[560px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/88 via-black/42 to-transparent p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
                Centre sélectionné
              </p>
              <h3 className="mt-3 text-3xl leading-none text-white md:text-4xl">
                {activeLocation.name}
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-white/78 md:text-base">
                {activeLocation.address}
              </p>
            </div>
          </div>

          <div className="grid gap-4 p-6 md:grid-cols-2 md:p-8">
            <InfoBox
              icon={<MapPin className="size-4 text-primary" />}
              label="Adresse"
              value={activeLocation.address}
            />
            <InfoBox
              icon={<Clock3 className="size-4 text-primary" />}
              label="Horaires"
              value={activeLocation.hours}
            />
            <InfoBox
              icon={<Phone className="size-4 text-primary" />}
              label="Téléphone"
              value={
                <a
                  href={`tel:${activeLocation.phone.replace(/\s+/g, "")}`}
                  className="hover:text-primary"
                >
                  {activeLocation.phone}
                </a>
              }
            />
            <InfoBox
              icon={<TrainFront className="size-4 text-primary" />}
              label="Accès"
              value={activeLocation.access}
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-white/8 p-6 sm:flex-row sm:flex-wrap md:p-8">
            <Button asChild size="lg">
              <Link href={`/reservation?location=${encodeURIComponent(activeLocation.name)}`}>
                Réserver dans ce salon
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={`tel:${activeLocation.phone.replace(/\s+/g, "")}`}>Appeler le salon</a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="justify-start sm:justify-center">
              <Link
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeLocation.mapQuery)}`}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink className="size-4" />
                Ouvrir dans Maps
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function InfoBox({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="rounded-[24px] border border-white/8 bg-white/[0.03] p-4 md:p-5">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-3 text-sm leading-7 text-foreground">{value}</div>
    </div>
  );
}
