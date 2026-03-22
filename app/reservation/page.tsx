import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { ReservationPracticalInfo } from "@/components/reservation-practical-info";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SectionHeading } from "@/components/section-heading";
import { salonLocations, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Réservation",
  description: "Réservez votre créneau premium chez Maison Noir Barber.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; location?: string }>;
}) {
  const params = await searchParams;
  const initialService = services.some((service) => service.slug === params.service)
    ? params.service
    : services[0]?.slug;
  const initialLocation = salonLocations.some(
    (location) => location.name === params.location,
  )
    ? params.location
    : salonLocations[0]?.name;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-shell py-16 md:py-24">
        <SectionHeading
          eyebrow="Réservation"
          title="Prenez rendez-vous en quelques instants"
          description="Un formulaire direct, une lecture claire de votre demande et un enregistrement local immédiat pour la démo."
        />
        <div className="mt-12">
          <BookingForm
            initialService={initialService}
            initialLocation={initialLocation}
          />
        </div>
        <div className="mt-10">
          <ReservationPracticalInfo selectedLocationName={initialLocation} />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
