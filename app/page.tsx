import Link from "next/link";
import {
  ArrowRight,
  Quote,
  Sparkles,
  Star,
  Waypoints,
} from "lucide-react";
import { LocationsSection } from "@/components/locations-section";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { brand, salonLocations, services, testimonials } from "@/lib/site-data";
import { cn, formatPrice } from "@/lib/utils";

const heroImage =
  "https://images.unsplash.com/photo-1512690459411-b0fdce92d1ad?auto=format&fit=crop&w=1600&q=80";
const transitionImage =
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1600&q=80";
const craftsmanshipImage =
  "https://images.unsplash.com/photo-1503951458645-643d53bfd90f?auto=format&fit=crop&w=1600&q=80";

const ritualMoments = [
  {
    title: "Accueil précis",
    text: "On clarifie la forme, la longueur et l’intention avant le premier coup de ciseaux.",
  },
  {
    title: "Exécution nette",
    text: "Fondu, structure, contours: chaque zone est travaillée avec un rythme maîtrisé.",
  },
  {
    title: "Finition durable",
    text: "Le résultat doit tenir au bureau, le soir, et jusqu’au prochain passage.",
  },
];

const featuredServices = services.filter((service) =>
  ["coupe-classique", "degrade", "soin-premium"].includes(service.slug),
);

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.38),rgba(8,8,8,0.86)),radial-gradient(circle_at_20%_20%,rgba(211,182,138,0.18),transparent_20%),linear-gradient(90deg,rgba(8,8,8,0.34),rgba(8,8,8,0.14),rgba(8,8,8,0.44))]" />
          <div className="container-shell relative flex min-h-[calc(100vh-5rem)] flex-col justify-between py-6 md:py-8">
            <Reveal
              className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.28em] text-[#d8d0c4]"
              delay={50}
            >
              <span>Paris 3e • Rendez-vous sur mesure</span>
              <span>{brand.tagline}</span>
            </Reveal>

            <div className="grid flex-1 gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px] xl:items-stretch xl:py-10">
              <Reveal delay={120}>
                <div className="premium-panel relative flex min-h-[520px] overflow-hidden rounded-[42px] border border-white/8 p-6 md:p-8 xl:p-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(211,182,138,0.3),transparent_28%),linear-gradient(135deg,rgba(255,255,255,0.06),transparent_40%),linear-gradient(180deg,rgba(0,0,0,0.12),rgba(0,0,0,0.68))]" />
                  <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <Badge>Maison Noir Barber</Badge>
                      <div className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.24em] text-primary">
                        Prochain créneau 17:45
                      </div>
                    </div>

                    <div className="space-y-7">
                      <p className="max-w-md text-sm leading-7 text-[#d5cfc5] md:text-[15px]">
                        Un barber shop pensé comme une adresse éditoriale: nette,
                        calme, sûre, avec un goût du détail visible à chaque étape.
                      </p>
                      <h1 className="max-w-4xl text-balance text-[clamp(3.4rem,8vw,7rem)] leading-[0.92] font-semibold text-foreground">
                        Le style commence
                        <br />
                        dans la manière
                        <br />
                        d’entrer.
                      </h1>
                    </div>

                    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
                      <div className="max-w-xl">
                        <p className="text-base leading-8 text-[#e0d8cb] md:text-lg">
                          {brand.name} associe précision technique, atmosphère feutrée
                          et réservation sans friction pour donner au grooming une
                          présence plus calme, plus juste, plus mémorable.
                        </p>
                      </div>
                      <div className="flex flex-col gap-3 sm:flex-row xl:flex-col">
                        <Button asChild size="lg">
                          <Link href="/reservation">
                            Réserver maintenant
                            <ArrowRight className="size-4" />
                          </Link>
                        </Button>
                        <Button asChild size="lg" variant="secondary">
                          <Link href="/prestations">Explorer les prestations</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className="grid gap-4 lg:grid-rows-[minmax(0,1fr)_auto]">
                <Reveal delay={220}>
                  <Card className="overflow-hidden rounded-[34px] border-primary/10">
                    <CardContent className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden p-6">
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),transparent),radial-gradient(circle_at_bottom_right,rgba(211,182,138,0.2),transparent_38%)]" />
                      <div className="relative flex items-center justify-between">
                        <span className="text-xs uppercase tracking-[0.28em] text-primary/80">
                          Ambiance
                        </span>
                        <Sparkles className="size-4 text-primary" />
                      </div>
                      <div className="relative space-y-4">
                        <p className="font-serif text-4xl leading-none text-foreground">
                          Feutrée, urbaine, précise.
                        </p>
                        <p className="text-sm leading-7">
                          Lumière basse, textures mates, gestuelle propre. Une
                          atmosphère qui rassure avant même la première coupe.
                        </p>
                        <Link
                          href="/reservation"
                          className="inline-flex items-center gap-2 text-sm text-foreground hover:text-primary"
                        >
                          Choisir un créneau
                          <ArrowRight className="size-4" />
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>

                <Reveal className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1" delay={320}>
                  {[
                    { label: "Note moyenne", value: "4.9/5" },
                    { label: "Créneaux précis", value: "12 / jour" },
                    { label: "Satisfaction", value: "98%" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[26px] border border-white/8 bg-black/32 px-5 py-5 backdrop-blur-xl"
                    >
                      <p className="text-xs uppercase tracking-[0.24em] text-[#b9b0a4]">
                        {item.label}
                      </p>
                      <p className="mt-3 text-3xl font-semibold text-foreground">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </Reveal>
              </div>
            </div>

            <Reveal
              className="flex items-center justify-between gap-4 border-t border-white/6 pt-5 text-xs uppercase tracking-[0.24em] text-muted-foreground"
              delay={380}
            >
              <span>Scroll pour découvrir la maison</span>
              <Link href="/reservation" className="text-primary hover:text-foreground">
                Réserver un passage
              </Link>
            </Reveal>
          </div>
        </section>

        <section className="border-y border-white/6 bg-[#13110f] py-18">
          <div className="container-shell grid gap-6 xl:grid-cols-[0.95fr_1.05fr] xl:items-center">
            <Reveal>
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-primary/80">
                  Une adresse qui se découvre
                </p>
                <p className="mt-6 max-w-xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
                  “On sent immédiatement que tout a été réglé avec soin, sans rien
                  d’ostentatoire.”
                </p>
              </div>
            </Reveal>
            <Reveal className="grid gap-4 md:grid-cols-[1fr_0.7fr]" delay={120}>
              <div className="rounded-[32px] border border-white/8 bg-black/30 p-6">
                <Quote className="size-5 text-primary" />
                <p className="mt-4 text-base leading-8">
                  Le lieu se révèle par séquences: matière, lumière, service, puis
                  résultat. L’expérience n’est pas une suite de blocs, c’est une
                  progression maîtrisée.
                </p>
              </div>
              <div className="rounded-[32px] border border-white/8 bg-primary/10 p-6">
                <p className="text-xs uppercase tracking-[0.24em] text-primary">
                  Navigation directe
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/prestations" className="text-sm text-foreground hover:text-primary">
                    Voir les prestations
                  </Link>
                  <Link href="/reservation" className="text-sm text-foreground hover:text-primary">
                    Réserver maintenant
                  </Link>
                  <Link href="/admin" className="text-sm text-foreground hover:text-primary">
                    Accéder à l’admin
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <Reveal className="relative my-8 md:my-12">
          <section className="relative min-h-[52vh] overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${transitionImage})` }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.3),rgba(8,8,8,0.74)),radial-gradient(circle_at_center,rgba(211,182,138,0.1),transparent_26%)]" />
            <div className="container-shell relative flex min-h-[52vh] items-end py-10 md:py-14">
              <div className="max-w-2xl space-y-4">
                <Badge variant="outline" className="text-primary">
                  Interlude
                </Badge>
                <h2 className="text-balance text-5xl leading-none text-foreground md:text-6xl">
                  La lumière, la texture et le silence participent autant que la coupe.
                </h2>
                <Link
                  href="/reservation"
                  className="inline-flex items-center gap-2 text-sm text-foreground hover:text-primary"
                >
                  Réserver dans cette ambiance
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </section>
        </Reveal>

        <section id="maison" className="container-shell py-22 md:py-30">
          <div className="grid gap-10 xl:grid-cols-12">
            <Reveal className="space-y-6 xl:col-span-5 xl:pt-14">
              <Badge variant="outline" className="text-primary">
                La maison
              </Badge>
              <h2 className="text-balance text-5xl leading-none text-foreground md:text-6xl">
                Un lieu urbain, calme et impeccablement réglé.
              </h2>
              <p className="max-w-xl text-base leading-8 md:text-lg">
                Pensé pour ceux qui veulent plus qu’une coupe: une adresse fiable,
                des repères clairs, et une sensation de maîtrise du premier clic à
                la dernière finition.
              </p>
            </Reveal>

            <div className="grid gap-5 xl:col-span-7">
              {[
                {
                  title: "Lumière basse, matières sobres",
                  text: "Les volumes respirent, les surfaces sont mates, la palette reste contenue pour laisser la coupe prendre la première place.",
                  className: "xl:mr-20",
                },
                {
                  title: "Service fluide, sans friction",
                  text: "On comprend vite où aller, quoi réserver et comment revenir. L’interface suit le même principe que le salon: précision et économie de geste.",
                  className: "xl:ml-16",
                },
                {
                  title: "Conseil discret, résultat lisible",
                  text: "Pas de sur-promesse. Une conversation brève, une exécution nette et un rendu qui tient dans la vraie vie.",
                  className: "xl:mr-32",
                },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 90}>
                  <Card className={cn("rounded-[34px]", item.className)}>
                    <CardContent className="grid gap-5 p-7 md:grid-cols-[auto_1fr]">
                      <div className="flex size-12 items-center justify-center rounded-full border border-white/8 bg-white/4 text-primary">
                        <span className="text-xs tracking-[0.2em]">{`0${index + 1}`}</span>
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-3xl text-foreground">{item.title}</h3>
                        <p className="text-sm leading-8">{item.text}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(0,0,0,0))] py-22 md:py-30">
          <div className="absolute inset-y-0 left-0 right-[18%] rounded-r-[44px] border-y border-r border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0)),radial-gradient(circle_at_20%_30%,rgba(211,182,138,0.14),transparent_28%)]" />
          <div className="container-shell relative grid gap-10 xl:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="space-y-6 xl:sticky xl:top-32 xl:h-fit">
              <Badge variant="outline" className="text-primary">
                Prestations revisitées
              </Badge>
              <h2 className="text-balance text-5xl leading-none text-foreground md:text-6xl">
                Une lecture service par service, sans cartes génériques.
              </h2>
              <p className="max-w-md text-base leading-8">
                Chaque prestation se découvre comme une pièce à part: intention,
                durée, prix, puis réservation immédiate au bon moment du scroll.
              </p>
              <Link
                href="/prestations"
                className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
              >
                Voir toutes les prestations
              </Link>
            </Reveal>

            <div className="grid gap-4">
              {featuredServices.map((service, index) => (
                <Reveal key={service.slug} delay={index * 70}>
                  <Link href={`/reservation?service=${service.slug}`} className="group">
                    <article className="premium-panel rounded-[34px] border border-white/8 p-6 md:p-7 lg:grid lg:grid-cols-[80px_1fr_auto] lg:items-center lg:gap-8 hover:border-primary/24 hover:bg-white/[0.055] hover:-translate-y-1">
                      <div className="mb-5 text-xs uppercase tracking-[0.28em] text-primary/75 lg:mb-0">
                        {`0${index + 1}`}
                      </div>
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="text-4xl leading-none text-foreground">
                            {service.name}
                          </h3>
                          <Badge variant="outline">{service.accent}</Badge>
                        </div>
                        <p className="max-w-xl text-sm leading-8">{service.description}</p>
                      </div>
                      <div className="mt-6 flex items-center justify-between gap-4 lg:mt-0 lg:flex-col lg:items-end">
                        <div className="text-right">
                          <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
                            {service.duration}
                          </p>
                          <p className="mt-2 font-serif text-4xl text-foreground">
                            {formatPrice(service.price)}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-2 text-sm text-foreground group-hover:text-primary">
                          Réserver
                          <ArrowRight className="size-4" />
                        </span>
                      </div>
                    </article>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="container-shell py-22 md:py-30">
          <div className="grid gap-10 xl:grid-cols-[1.05fr_0.95fr]">
            <Reveal>
              <Card className="overflow-hidden rounded-[40px] border-primary/12">
                <CardContent className="relative overflow-hidden p-8 md:p-10">
                  <div
                    className="absolute inset-0 bg-cover bg-center opacity-34"
                    style={{ backgroundImage: `url(${craftsmanshipImage})` }}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.56),rgba(8,8,8,0.82)),radial-gradient(circle_at_top_left,rgba(211,182,138,0.18),transparent_26%)]" />
                  <div className="relative space-y-8">
                    <div className="flex items-center gap-3">
                      <Waypoints className="size-5 text-primary" />
                      <p className="text-xs uppercase tracking-[0.28em] text-primary/80">
                        Savoir-faire
                      </p>
                    </div>
                    <h2 className="text-balance text-5xl leading-none text-foreground md:text-6xl">
                      Une coupe se lit dans le détail, pas dans l’effet.
                    </h2>
                    <div className="grid gap-5">
                      {ritualMoments.map((step) => (
                        <div
                          key={step.title}
                          className="rounded-[26px] border border-white/8 bg-black/28 p-5"
                        >
                          <p className="text-lg font-medium text-foreground">{step.title}</p>
                          <p className="mt-2 text-sm leading-7 text-[#d4ccbf]">
                            {step.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>

            <div className="grid gap-5">
              <Reveal delay={100}>
                <Card className="rounded-[34px]">
                  <CardContent className="space-y-6 p-8">
                    <div className="flex gap-1 text-primary">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="size-4 fill-current" />
                      ))}
                    </div>
                    <p className="font-serif text-4xl leading-tight text-foreground">
                      “Le lieu impose le calme. Le service, lui, impose la confiance.”
                    </p>
                    <p className="text-sm uppercase tracking-[0.24em]">
                      Client fidèle • Paris
                    </p>
                  </CardContent>
                </Card>
              </Reveal>

              <div className="grid gap-5 md:grid-cols-2">
                {testimonials.slice(0, 2).map((testimonial, index) => (
                  <Reveal key={testimonial.name} delay={180 + index * 80}>
                    <Card className="rounded-[30px]">
                      <CardContent className="space-y-5 p-7">
                        <p className="text-base leading-8 text-foreground">
                          “{testimonial.quote}”
                        </p>
                        <div>
                          <p className="font-medium text-foreground">{testimonial.name}</p>
                          <p className="text-sm">{testimonial.role}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container-shell py-22 md:py-30">
          <Reveal>
            <LocationsSection locations={salonLocations} />
          </Reveal>
        </section>

        <section className="relative py-24 md:py-32">
          <div className="container-shell">
            <Reveal>
              <Card className="overflow-hidden rounded-[42px] border-primary/14">
                <CardContent className="relative min-h-[420px] p-0">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[1600ms] hover:scale-[1.03]"
                    style={{ backgroundImage: `url(${heroImage})` }}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(211,182,138,0.22),transparent_24%),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_30%),linear-gradient(180deg,rgba(0,0,0,0.18),rgba(0,0,0,0.82))]" />
                  <div className="relative flex h-full min-h-[420px] flex-col justify-between p-8 md:p-12">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Badge>Dernière étape</Badge>
                      <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                        Un clic, un créneau, un résultat net
                      </p>
                    </div>

                    <div className="grid gap-8 xl:grid-cols-[1fr_auto] xl:items-end">
                      <div className="space-y-5">
                        <h2 className="max-w-4xl text-balance text-5xl leading-none text-foreground md:text-7xl">
                          Réservez au moment où l’envie devient décision.
                        </h2>
                        <p className="max-w-2xl text-base leading-8 text-[#ddd4c8] md:text-lg">
                          Pas besoin d’aller chercher un CTA final caché. Il est là,
                          au cœur du récit, exactement quand l’intérêt se transforme en
                          action.
                        </p>
                      </div>
                      <div className="flex flex-col gap-4 sm:flex-row xl:flex-col">
                        <Button asChild size="lg">
                          <Link href="/reservation">Réserver maintenant</Link>
                        </Button>
                        <Button asChild size="lg" variant="secondary">
                          <Link href="/prestations">Voir les services</Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
