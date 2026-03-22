import type { Metadata } from "next";
import Link from "next/link";
import { CarFront, ExternalLink, Phone, TrainFront } from "lucide-react";
import { ContactCenters } from "@/components/contact-centers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { brand, salonLocations } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact, accès, horaires et informations pratiques Maison Noir Barber.",
};

const faqs = [
  {
    question: "Dois-je réserver à l’avance ?",
    answer:
      "Oui, c’est préférable. Les créneaux les plus demandés partent vite, en particulier le soir et le samedi.",
  },
  {
    question: "Puis-je modifier ou annuler mon rendez-vous ?",
    answer:
      "Oui. Un simple appel au salon suffit pour ajuster un créneau ou prévenir d’un contretemps.",
  },
  {
    question: "Combien de temps avant mon heure dois-je arriver ?",
    answer:
      "Cinq minutes suffisent pour démarrer dans de bonnes conditions et garder un rythme précis sur la journée.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-shell py-16 md:py-24">
        <SectionHeading
          eyebrow="Contact / Accès"
          title="Préparer sa visite sans détour"
          description="Horaires, téléphone, accès et adresses: tout ce qu’il faut pour choisir un salon, réserver rapidement et venir sans friction."
        />

        <div className="mt-12 grid gap-8">
          <Card className="rounded-[38px] border-primary/12">
            <CardContent className="grid gap-6 p-6 md:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
              <div>
                <Badge>Maison Noir</Badge>
                <h1 className="mt-5 max-w-4xl text-balance text-4xl leading-none text-foreground md:text-6xl">
                  Un contact clair, des adresses nettes, aucun détour inutile.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 md:text-lg">
                  Appeler, trouver le bon salon, vérifier l’accès ou réserver:
                  tout doit rester immédiat, lisible et rassurant.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg">
                    <Link href={`tel:${brand.phone.replace(/\s+/g, "")}`}>Appeler Maison Noir</Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <Link href="/reservation">Réserver un créneau</Link>
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <InfoRow
                  icon={<Phone className="size-4 text-primary" />}
                  label="Téléphone principal"
                  value={
                    <a
                      href={`tel:${brand.phone.replace(/\s+/g, "")}`}
                      className="hover:text-primary"
                    >
                      {brand.phone}
                    </a>
                  }
                />
                <InfoRow
                  icon={<TrainFront className="size-4 text-primary" />}
                  label="Accès"
                  value="Métro, taxi, parking et itinéraire disponibles selon le centre choisi."
                />
                <InfoRow
                  icon={<CarFront className="size-4 text-primary" />}
                  label="Conseil pratique"
                  value="Prévoir cinq minutes d’avance suffit pour conserver une prise en charge fluide."
                />
                <InfoRow
                  icon={<ExternalLink className="size-4 text-primary" />}
                  label="Réservation"
                  value="Le centre sélectionné peut être repris directement dans le formulaire de réservation."
                />
              </div>
            </CardContent>
          </Card>

          <ContactCenters locations={salonLocations} />

          <div className="grid gap-8">
            <div className="grid gap-5 xl:grid-cols-2">
              <Card className="rounded-[32px]">
                <CardHeader>
                  <CardTitle className="text-3xl">Accès</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <InfoRow
                    icon={<TrainFront className="size-4 text-primary" />}
                    label="Métro"
                    value="Hôtel de Ville, Rambuteau, Victor Hugo, Rome ou Pont Cardinet selon le centre."
                  />
                  <InfoRow
                    icon={<CarFront className="size-4 text-primary" />}
                    label="Parking"
                    value="Solutions de stationnement à quelques minutes de chaque adresse."
                  />
                  <InfoRow
                    icon={<ExternalLink className="size-4 text-primary" />}
                    label="Conseil"
                    value="Prévoyez cinq minutes d’avance pour conserver un accueil fluide et un démarrage précis."
                  />
                </CardContent>
              </Card>

              <Card className="rounded-[32px]">
                <CardHeader>
                  <CardTitle className="text-3xl">Questions fréquentes</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {faqs.map((faq) => (
                    <div
                      key={faq.question}
                      className="rounded-[22px] border border-white/8 bg-white/[0.03] p-4"
                    >
                      <p className="text-lg text-foreground">{faq.question}</p>
                      <p className="mt-2 text-sm leading-7">{faq.answer}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="rounded-[34px] border-white/8 bg-white/[0.03]">
              <CardContent className="p-6 md:p-8">
                <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
                  Contact direct
                </p>
                <h2 className="mt-4 text-4xl leading-none text-foreground md:text-5xl">
                  {brand.phone}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-8">
                  Un seul numéro pour poser une question, ajuster un rendez-vous
                  ou vérifier une disponibilité avant de venir.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild size="lg">
                    <Link href={`tel:${brand.phone.replace(/\s+/g, "")}`}>Appeler maintenant</Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary">
                    <Link href="/reservation">Prendre rendez-vous</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function InfoRow({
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
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>
      <div className="mt-3 text-sm leading-7 text-foreground">{value}</div>
    </div>
  );
}
