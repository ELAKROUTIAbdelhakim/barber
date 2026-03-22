import type { BookingRecord, BookingStatus } from "@/types/booking";
import { getServiceDurationMinutes } from "@/lib/site-data";

export const DEMO_BOOKINGS_STORAGE_KEY = "maison-noir-bookings";

function isBookingStatus(value: string): value is BookingStatus {
  return ["pending", "confirmed", "cancelled"].includes(value);
}

function toIsoDate(daysFromNow: number) {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  return date.toISOString().split("T")[0];
}

export function getDefaultDemoBookings(): BookingRecord[] {
  return [
    {
      id: "demo-booking-1",
      customer_name: "Karim L.",
      phone: "+33 6 18 24 77 02",
      location: "Maison Noir Archives",
      service: "degrade",
      booking_date: toIsoDate(1),
      booking_time: "10:30",
      note: "Dégradé bas, finition naturelle.",
      status: "confirmed",
      created_at: new Date().toISOString(),
    },
    {
      id: "demo-booking-2",
      customer_name: "Julien M.",
      phone: "+33 6 11 42 60 18",
      location: "Maison Noir Victor Hugo",
      service: "coupe-barbe",
      booking_date: toIsoDate(1),
      booking_time: "14:00",
      note: "Barbe à restructurer, contours nets.",
      status: "pending",
      created_at: new Date().toISOString(),
    },
    {
      id: "demo-booking-3",
      customer_name: "Samir T.",
      phone: "+33 6 45 71 28 39",
      location: "Maison Noir Batignolles",
      service: "soin-premium",
      booking_date: toIsoDate(2),
      booking_time: "16:15",
      note: "Première visite, souhaite un conseil complet.",
      status: "confirmed",
      created_at: new Date().toISOString(),
    },
    {
      id: "demo-booking-4",
      customer_name: "Thomas R.",
      phone: "+33 6 20 55 64 91",
      location: "Maison Noir Archives",
      service: "barbe",
      booking_date: toIsoDate(3),
      booking_time: "12:00",
      note: null,
      status: "cancelled",
      created_at: new Date().toISOString(),
    },
  ];
}

function ensureDemoBookings() {
  const defaultBookings = getDefaultDemoBookings();
  saveStoredBookings(defaultBookings);
  return defaultBookings;
}

export function readStoredBookings(): BookingRecord[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(DEMO_BOOKINGS_STORAGE_KEY);

  if (!raw) {
    return ensureDemoBookings();
  }

  try {
    const parsed = JSON.parse(raw) as BookingRecord[];

    if (!Array.isArray(parsed) || parsed.length === 0) {
      return ensureDemoBookings();
    }

    return parsed
      .filter(
        (booking) =>
          typeof booking.id === "string" &&
          typeof booking.customer_name === "string" &&
          typeof booking.phone === "string" &&
          typeof booking.location === "string" &&
          typeof booking.service === "string" &&
          typeof booking.booking_date === "string" &&
          typeof booking.booking_time === "string" &&
          typeof booking.created_at === "string" &&
          isBookingStatus(booking.status),
      )
      .sort((a, b) => {
        if (a.booking_date === b.booking_date) {
          return a.booking_time.localeCompare(b.booking_time);
        }

        return a.booking_date.localeCompare(b.booking_date);
      });
  } catch {
    return ensureDemoBookings();
  }
}

export function saveStoredBookings(bookings: BookingRecord[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(DEMO_BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
}

export function createDemoBooking(
  input: Omit<BookingRecord, "id" | "created_at" | "status">,
): BookingRecord {
  return {
    id: crypto.randomUUID(),
    status: "pending",
    created_at: new Date().toISOString(),
    ...input,
    note: input.note?.trim() || null,
  };
}

export function updateStoredBookingStatus(id: string, status: BookingStatus) {
  const current = readStoredBookings();
  const next = current.map((booking) =>
    booking.id === id ? { ...booking, status } : booking,
  );

  saveStoredBookings(next);
  return next;
}

export function deleteStoredBooking(id: string) {
  const current = readStoredBookings();
  const next = current.filter((booking) => booking.id !== id);
  saveStoredBookings(next);
  return next;
}

export function timeToMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function hasBookingConflict(
  candidate: {
    booking_date: string;
    booking_time: string;
    location: string;
    service: string;
  },
  bookings: BookingRecord[],
  excludedBookingId?: string,
) {
  const candidateStart = timeToMinutes(candidate.booking_time);
  const candidateEnd = candidateStart + getServiceDurationMinutes(candidate.service);

  return bookings.some((booking) => {
    if (booking.id === excludedBookingId) {
      return false;
    }

    if (booking.status !== "confirmed") {
      return false;
    }

    if (
      booking.booking_date !== candidate.booking_date ||
      booking.location !== candidate.location
    ) {
      return false;
    }

    const bookingStart = timeToMinutes(booking.booking_time);
    const bookingEnd = bookingStart + getServiceDurationMinutes(booking.service);

    return candidateStart < bookingEnd && candidateEnd > bookingStart;
  });
}

export function getUnavailableTimeSlots(input: {
  booking_date: string;
  location: string;
  service: string;
  slots: string[];
  bookings: BookingRecord[];
}) {
  return input.slots.filter((slot) =>
    hasBookingConflict(
      {
        booking_date: input.booking_date,
        booking_time: slot,
        location: input.location,
        service: input.service,
      },
      input.bookings,
    ),
  );
}

export function updateStoredBookingStatusSafely(id: string, status: BookingStatus) {
  const current = readStoredBookings();
  const booking = current.find((item) => item.id === id);

  if (!booking) {
    return {
      ok: false,
      message: "Réservation introuvable.",
      bookings: current,
    };
  }

  if (
    status === "confirmed" &&
    hasBookingConflict(
      {
        booking_date: booking.booking_date,
        booking_time: booking.booking_time,
        location: booking.location,
        service: booking.service,
      },
      current,
      booking.id,
    )
  ) {
    return {
      ok: false,
      message:
        "Impossible de confirmer: un autre rendez-vous confirmé occupe déjà ce créneau sur ce salon.",
      bookings: current,
    };
  }

  const next = current.map((item) => (item.id === id ? { ...item, status } : item));
  saveStoredBookings(next);

  return {
    ok: true,
    message: "Statut mis à jour.",
    bookings: next,
  };
}
