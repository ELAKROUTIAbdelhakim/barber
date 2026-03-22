import Link from "next/link";
import { Clock3, MapPin, Navigation, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { salonLocations } from "@/lib/site-data";

export function ReservationPracticalInfo({
  selectedLocationName,
}: {
  selectedLocationName?: string;
}) {
  const mainLocation =
    salonLocations.find((location) => location.name === selectedLocationName) ??
    salonLocations[0];

  return (
    <Card className="rounded-[34px]">
      <CardHeader className="space-y-3">
        <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
          Horaires, contact et acces
        </p>
        <CardTitle className="text-3xl">Préparer votre venue sans friction</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        <InfoItem
          icon={<Clock3 className="size-4 text-primary" />}
          label="Horaires"
          content={mainLocation.hours}
        />
        <InfoItem
          icon={<Phone className="size-4 text-primary" />}
          label="Telephone"
          content={
            <a href={`tel:${mainLocation.phone.replace(/\s+/g, "")}`} className="hover:text-primary">
              {mainLocation.phone}
            </a>
          }
        />
        <InfoItem
          icon={<MapPin className="size-4 text-primary" />}
          label="Adresse"
          content={mainLocation.address}
        />
        <InfoItem
          icon={<Navigation className="size-4 text-primary" />}
          label="Acces"
          content={mainLocation.access}
        />

        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`tel:${mainLocation.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:bg-[#dcc29c]"
          >
            Appeler maintenant
          </Link>
          <Link
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mainLocation.mapQuery)}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/4 px-5 py-3 text-sm font-medium text-foreground hover:bg-white/8"
          >
            Ouvrir l’itinéraire
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

function InfoItem({
  icon,
  label,
  content,
}: {
  icon: React.ReactNode;
  label: string;
  content: React.ReactNode;
}) {
  return (
    <div className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-3 text-sm leading-7 text-foreground">{content}</div>
    </div>
  );
}
