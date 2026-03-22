"use client";

import dynamic from "next/dynamic";

const AdminBookings = dynamic(
  () => import("@/components/admin-bookings").then((module) => module.AdminBookings),
  {
    ssr: false,
    loading: () => (
      <div className="mt-12">
        <div className="rounded-[30px] border border-white/8 bg-white/[0.03] p-8">
          <p className="text-lg text-foreground">Chargement des réservations...</p>
          <p className="mt-2 text-sm leading-7">
            Lecture des données locales du navigateur.
          </p>
        </div>
      </div>
    ),
  },
);

export function AdminBookingsShell() {
  return <AdminBookings />;
}
