import type { Metadata } from "next";
import { AdminBookingsShell } from "@/components/admin-bookings-shell";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Admin",
  description: "Interface admin Maison Noir Barber pour gérer les réservations.",
};
export default function AdminPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-shell py-16 md:py-24">
        <AdminBookingsShell />
      </main>
      <SiteFooter />
    </div>
  );
}
