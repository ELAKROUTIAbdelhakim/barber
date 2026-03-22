import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock3, Scissors, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/lib/site-data";
import { formatPrice } from "@/lib/utils";

const servicesHeroImage =
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=80";
const servicesTransitionImage =
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1600&q=80";

export const metadata: Metadata = {
  title: "Prestations",
  description: "Découvrez les prestations premium de Maison Noir Barber.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden py-16 md:py-24">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${servicesHeroImage})` }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.34),rgba(8,8,8,0.78)),radial-gradient(circle_at_top_left,rgba(211,182,138,0.18),transparent_22%)]" />
          <div className="container-shell relative grid gap-8 xl:grid-cols-[1.1fr_0.9fr] xl:items-end">
            <Reveal className="space-y-6">
              <Badge>Prestations</Badge>
              <h1 className="text-balance text-6xl leading-none text-foreground md:text-8xl">
                Une collection de services pensée comme une sélection éditoriale.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-[#ddd4c8] md:text-lg">
                Ici, pas de grille impersonnelle. Chaque prestation se lit avec sa
                propre présence, sa durée, son rythme et son tarif.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <Card className="rounded-[34px] border-primary/10">
                <CardContent className="space-y-5 p-7">
                  <div className="flex items-center gap-3 text-primary">
                    <Sparkles className="size-4" />
                    <p className="text-xs uppercase tracking-[0.28em]">
                      Ligne Maison Noir
                    </p>
                  </div>
                  <p className="font-serif text-4xl leading-tight text-foreground">
                    Des formats calibrés pour être simples à choisir et impeccables à
                    porter.
                  </p>
                  <Button asChild variant="secondary">
                    <Link href="/reservation">Réserver un créneau</Link>
                  </Button>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </section>

        <section className="container-shell pb-16 md:pb-24">
          <div className="grid gap-5">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={index * 70}>
                <article
                  className={`premium-panel rounded-[36px] border border-white/8 p-6 md:p-8 ${
                    index % 2 === 0 ? "xl:mr-20" : "xl:ml-20"
                  }`}
                >
                  <div className="grid gap-6 xl:grid-cols-[90px_1fr_auto] xl:items-center xl:gap-8">
                    <div className="flex items-center gap-4 xl:block">
                      <span className="text-xs uppercase tracking-[0.28em] text-primary/75">
                        {`0${index + 1}`}
                      </span>
                      <Badge variant="outline">{service.accent}</Badge>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-4">
                        <h2 className="text-4xl leading-none text-foreground md:text-5xl">
                          {service.name}
                        </h2>
                        <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock3 className="size-4" />
                          {service.duration}
                        </span>
                      </div>
                      <p className="max-w-2xl text-base leading-8">{service.description}</p>
                    </div>

                    <div className="flex items-center justify-between gap-4 xl:flex-col xl:items-end">
                      <p className="font-serif text-4xl text-foreground md:text-5xl">
                        {formatPrice(service.price)}
                      </p>
                      <Button asChild>
                        <Link href={`/reservation?service=${service.slug}`}>
                          Réserver
                          <ArrowRight className="size-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="relative my-6 md:my-10">
          <section className="relative min-h-[44vh] overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${servicesTransitionImage})` }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.28),rgba(8,8,8,0.7)),radial-gradient(circle_at_center,rgba(211,182,138,0.14),transparent_28%)]" />
            <div className="container-shell relative flex min-h-[44vh] items-end py-10 md:py-14">
              <div className="max-w-2xl space-y-4">
                <Badge variant="outline" className="text-primary">
                  Transition
                </Badge>
                <h2 className="text-balance text-5xl leading-none text-foreground md:text-6xl">
                  Entre deux prestations, une même ligne: précision, tenue et élégance.
                </h2>
              </div>
            </div>
          </section>
        </Reveal>

        <section className="container-shell pb-20 md:pb-28">
          <Reveal>
            <Card className="overflow-hidden rounded-[40px] border-primary/15">
              <CardContent className="relative min-h-[340px] overflow-hidden p-8 md:p-10">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40"
                  style={{ backgroundImage: `url(${servicesHeroImage})` }}
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(211,182,138,0.22),transparent_26%),linear-gradient(135deg,rgba(255,255,255,0.06),transparent_34%),linear-gradient(180deg,rgba(0,0,0,0.24),rgba(0,0,0,0.74))]" />
                <div className="relative flex h-full flex-col justify-between gap-8">
                  <div className="flex items-center gap-3 text-primary">
                    <Scissors className="size-5" />
                    <p className="text-xs uppercase tracking-[0.28em]">
                      Focus expérience complète
                    </p>
                  </div>
                  <div className="grid gap-8 xl:grid-cols-[1fr_auto] xl:items-end">
                    <div className="space-y-4">
                      <h2 className="max-w-3xl text-balance text-5xl leading-none text-foreground md:text-6xl">
                        Coupe + barbe et Soin premium pour ceux qui veulent une vraie mise à niveau.
                      </h2>
                      <p className="max-w-2xl text-base leading-8 text-[#ddd4c8] md:text-lg">
                        Deux prestations qui concentrent le mieux l’ADN Maison Noir:
                        précision, confort, tempo juste et finition durable.
                      </p>
                    </div>
                    <div className="flex flex-col gap-4 sm:flex-row xl:flex-col">
                      <Button asChild size="lg">
                        <Link href="/reservation?service=coupe-barbe">
                          Réserver Coupe + barbe
                        </Link>
                      </Button>
                      <Button asChild size="lg" variant="secondary">
                        <Link href="/reservation?service=soin-premium">
                          Réserver Soin premium
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
