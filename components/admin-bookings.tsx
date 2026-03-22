"use client";

import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NativeSelect } from "@/components/ui/native-select";
import {
  deleteStoredBooking,
  getDefaultDemoBookings,
  readStoredBookings,
  saveStoredBookings,
  updateStoredBookingStatusSafely,
} from "@/lib/demo-bookings";
import { getServiceBySlug } from "@/lib/site-data";
import { formatDate } from "@/lib/utils";
import type { BookingRecord, BookingStatus } from "@/types/booking";

const statusLabels: Record<BookingStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  cancelled: "Annulée",
};

const statusBadgeVariant: Record<
  BookingStatus,
  "default" | "success" | "destructive"
> = {
  pending: "default",
  confirmed: "success",
  cancelled: "destructive",
};

export function AdminBookings() {
  const [statusFilter, setStatusFilter] = useState<BookingStatus | "all">("all");
  const [message, setMessage] = useState("");
  const [bookings, setBookings] = useState<BookingRecord[]>(() => readStoredBookings());

  const filteredBookings = useMemo(() => {
    if (statusFilter === "all") {
      return bookings;
    }

    return bookings.filter((booking) => booking.status === statusFilter);
  }, [bookings, statusFilter]);

  const handleStatusChange = (id: string, status: BookingStatus) => {
    const result = updateStoredBookingStatusSafely(id, status);
    setBookings(result.bookings);
    setMessage(result.message);
  };

  const handleDelete = (id: string) => {
    const next = deleteStoredBooking(id);
    setBookings(next);
    setMessage("Réservation supprimée définitivement.");
  };

  const handleResetDemoData = () => {
    const next = getDefaultDemoBookings();
    saveStoredBookings(next);
    setBookings(next);
    setMessage("Réservations d’exemple rechargées.");
  };

  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-4">
          <Badge variant="outline">Admin</Badge>
          <h1 className="text-5xl leading-none text-foreground md:text-6xl">
            Réservations enregistrées
          </h1>
          <p className="max-w-2xl text-base leading-8">
            Vue claire des demandes en attente, des confirmations et des annulations,
            avec un fonctionnement local adapté à une présentation fluide.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 md:w-auto md:min-w-[280px]">
          <Button type="button" variant="secondary" onClick={handleResetDemoData}>
            Recharger des réservations d’exemple
          </Button>
          <NativeSelect
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value as BookingStatus | "all")
            }
          >
            <option value="all">Tous les statuts</option>
            <option value="pending">En attente</option>
            <option value="confirmed">Confirmées</option>
            <option value="cancelled">Annulées</option>
          </NativeSelect>
        </div>
      </div>

      {message ? (
        <div className="mt-8 rounded-[24px] border border-white/8 bg-white/[0.03] px-5 py-4 text-sm text-foreground">
          {message}
        </div>
      ) : null}

      <div className="mt-12 grid gap-5">
        {filteredBookings.length === 0 ? (
          <Card className="rounded-[30px]">
            <CardContent className="p-8">
              <p className="text-lg text-foreground">Aucune réservation à afficher.</p>
              <p className="mt-2 text-sm leading-7">
                Les réservations de la démo sont enregistrées localement dans ce
                navigateur. Crée un rendez-vous depuis la page réservation pour le
                voir apparaître ici.
              </p>
            </CardContent>
          </Card>
        ) : null}

        {filteredBookings.length > 0 ? (
          filteredBookings.map((booking) => (
            <Card key={booking.id} className="rounded-[30px]">
              <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <CardTitle className="text-3xl">{booking.customer_name}</CardTitle>
                    <Badge variant={statusBadgeVariant[booking.status]}>
                      {statusLabels[booking.status]}
                    </Badge>
                  </div>
                  <p className="text-sm">
                    {booking.location} •{" "}
                    {getServiceBySlug(booking.service)?.name ?? booking.service} •{" "}
                    {formatDate(booking.booking_date)} à {booking.booking_time}
                  </p>
                </div>
                <div className="text-sm">
                  <p className="text-foreground">{booking.phone}</p>
                  <p>{booking.note || "Aucun commentaire"}</p>
                </div>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-3">
                {(["pending", "confirmed", "cancelled"] as BookingStatus[]).map(
                  (status) => (
                    <Button
                      key={status}
                      type="button"
                      onClick={() => handleStatusChange(booking.id, status)}
                      variant={status === booking.status ? "default" : "secondary"}
                      size="sm"
                    >
                      {statusLabels[status]}
                    </Button>
                  ),
                )}
                {booking.status === "cancelled" ? (
                  <Button
                    type="button"
                    onClick={() => handleDelete(booking.id)}
                    variant="secondary"
                    size="sm"
                    className="border border-rose-400/18 bg-rose-400/8 text-rose-100 hover:bg-rose-400/16"
                  >
                    <Trash2 className="size-4" />
                    Supprimer
                  </Button>
                ) : null}
              </CardContent>
            </Card>
          ))
        ) : null}
      </div>
    </>
  );
}
