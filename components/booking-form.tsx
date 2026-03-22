"use client";

import { useRef, useMemo, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Phone,
  Scissors,
  UserRound,
} from "lucide-react";
import {
  createDemoBooking,
  getUnavailableTimeSlots,
  hasBookingConflict,
  readStoredBookings,
  saveStoredBookings,
} from "@/lib/demo-bookings";
import { getServiceBySlug, salonLocations, services, timeSlots } from "@/lib/site-data";
import type { BookingFormState } from "@/types/booking";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { BookingSubmitButton } from "@/components/booking-submit-button";
import { formatPrice } from "@/lib/utils";

const initialState: BookingFormState = {
  success: false,
  message: "",
};

type BookingFormProps = {
  initialService?: string;
  initialLocation?: string;
};

export function BookingForm({
  initialService,
  initialLocation,
}: BookingFormProps) {
  const successMessageRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<BookingFormState>(initialState);
  const [selectedService, setSelectedService] = useState(
    initialService ?? services[0]?.slug ?? "",
  );
  const [selectedLocation, setSelectedLocation] = useState(
    initialLocation ?? salonLocations[0]?.name ?? "",
  );
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState(timeSlots[0] ?? "");
  const [customerName, setCustomerName] = useState("");
  const [storedBookings, setStoredBookings] = useState(() => readStoredBookings());

  const activeService = useMemo(
    () => services.find((service) => service.slug === selectedService) ?? services[0],
    [selectedService],
  );

  const unavailableSlots = useMemo(
    () =>
      bookingDate
        ? getUnavailableTimeSlots({
            booking_date: bookingDate,
            location: selectedLocation,
            service: selectedService,
            slots: timeSlots,
            bookings: storedBookings,
          })
        : [],
    [bookingDate, selectedLocation, selectedService, storedBookings],
  );
  const effectiveBookingTime = useMemo(() => {
    if (!bookingDate) {
      return bookingTime;
    }

    if (!unavailableSlots.includes(bookingTime)) {
      return bookingTime;
    }

    return timeSlots.find((slot) => !unavailableSlots.includes(slot)) ?? "";
  }, [bookingDate, bookingTime, unavailableSlots]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const customer_name = String(formData.get("customer_name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const location = String(formData.get("location") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const booking_date = String(formData.get("booking_date") ?? "").trim();
    const booking_time = String(formData.get("booking_time") ?? "").trim();
    const note = String(formData.get("note") ?? "").trim();

    const errors: BookingFormState["errors"] = {};

    if (customer_name.length < 2) {
      errors.customer_name = "Veuillez renseigner votre nom.";
    }

    if (phone.length < 8) {
      errors.phone = "Veuillez renseigner un numéro valide.";
    }

    if (!salonLocations.some((item) => item.name === location)) {
      errors.location = "Salon invalide.";
    }

    if (!services.some((item) => item.slug === service)) {
      errors.service = "Prestation invalide.";
    }

    if (!booking_date) {
      errors.booking_date = "Veuillez choisir une date.";
    }

    if (!timeSlots.includes(booking_time)) {
      errors.booking_time = "Créneau invalide.";
    }

    if (
      booking_date &&
      booking_time &&
      hasBookingConflict(
        {
          booking_date,
          booking_time,
          location,
          service,
        },
        storedBookings,
      )
    ) {
      errors.booking_time =
        "Ce créneau n’est plus disponible pour ce salon. Choisissez un autre horaire.";
    }

    if (Object.keys(errors).length > 0) {
      setState({
        success: false,
        message: "Certains champs doivent être corrigés.",
        errors,
      });
      return;
    }

    const nextBooking = createDemoBooking({
      customer_name,
      phone,
      location,
      service,
      booking_date,
      booking_time,
      note,
    });

    const current = readStoredBookings();
    saveStoredBookings([...current, nextBooking]);
    setStoredBookings(readStoredBookings());

    setState({
      success: true,
      message:
        "Votre rendez-vous a bien été enregistré dans la démo locale. Il est visible immédiatement dans l’admin de ce navigateur.",
    });
    requestAnimationFrame(() => {
      successMessageRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
    event.currentTarget.reset();
    setCustomerName("");
    setBookingDate("");
    setBookingTime(timeSlots[0] ?? "");
    setSelectedService(initialService ?? services[0]?.slug ?? "");
    setSelectedLocation(initialLocation ?? salonLocations[0]?.name ?? "");
  };

  return (
    <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
      <Card className="rounded-[34px]">
        <CardHeader className="space-y-3">
          <Badge>Réservation</Badge>
          <CardTitle className="text-4xl md:text-5xl">Choisissez votre moment</CardTitle>
          <CardDescription>
            Une interface claire, un créneau défini, une confirmation rapide. Rien de plus.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {state.success ? (
            <div
              ref={successMessageRef}
              className="rounded-[28px] border border-emerald-400/20 bg-emerald-400/8 p-6"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 size-5 text-emerald-300" />
                <div className="space-y-2">
                  <p className="font-medium text-foreground">Réservation enregistrée</p>
                  <p className="text-sm leading-7">{state.message}</p>
                </div>
              </div>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="customer_name">Nom</Label>
                <Input
                  id="customer_name"
                  name="customer_name"
                  placeholder="Votre nom complet"
                  required
                  onChange={(event) => setCustomerName(event.target.value)}
                />
                {state.errors?.customer_name ? (
                  <p className="text-xs text-rose-200">{state.errors.customer_name}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input id="phone" name="phone" placeholder="06 12 34 56 78" required />
                {state.errors?.phone ? (
                  <p className="text-xs text-rose-200">{state.errors.phone}</p>
                ) : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Salon</Label>
              <NativeSelect
                id="location"
                name="location"
                value={selectedLocation}
                onChange={(event) => setSelectedLocation(event.target.value)}
                required
              >
                {salonLocations.map((location) => (
                  <option key={location.name} value={location.name}>
                    {location.name} • {location.area}
                  </option>
                ))}
              </NativeSelect>
              {state.errors?.location ? (
                <p className="text-xs text-rose-200">{state.errors.location}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="service">Prestation</Label>
              <NativeSelect
                id="service"
                name="service"
                value={selectedService}
                onChange={(event) => setSelectedService(event.target.value)}
                required
              >
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.name}
                  </option>
                ))}
              </NativeSelect>
              {state.errors?.service ? (
                <p className="text-xs text-rose-200">{state.errors.service}</p>
              ) : null}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="booking_date">Date</Label>
                <Input
                  id="booking_date"
                  name="booking_date"
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  required
                  onChange={(event) => setBookingDate(event.target.value)}
                />
                {state.errors?.booking_date ? (
                  <p className="text-xs text-rose-200">{state.errors.booking_date}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="booking_time">Créneau horaire</Label>
                <NativeSelect
                  id="booking_time"
                  name="booking_time"
                  value={effectiveBookingTime}
                  onChange={(event) => setBookingTime(event.target.value)}
                  required
                >
                  {timeSlots.map((slot) => (
                    <option
                      key={slot}
                      value={slot}
                      disabled={unavailableSlots.includes(slot)}
                    >
                      {unavailableSlots.includes(slot) ? `${slot} • indisponible` : slot}
                    </option>
                  ))}
                </NativeSelect>
                {state.errors?.booking_time ? (
                  <p className="text-xs text-rose-200">{state.errors.booking_time}</p>
                ) : null}
                {!state.errors?.booking_time && bookingDate && unavailableSlots.length > 0 ? (
                  <p className="text-xs text-muted-foreground">
                    Les créneaux indisponibles correspondent à des rendez-vous déjà
                    confirmés sur ce salon.
                  </p>
                ) : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="note">Commentaire</Label>
              <Textarea
                id="note"
                name="note"
                placeholder="Indications complémentaires, préférence de coupe, barbe à restructurer..."
              />
            </div>

            {state.success ? null : state.message ? (
              <p className="text-sm text-rose-200">{state.message}</p>
            ) : null}

            <BookingSubmitButton />
          </form>
        </CardContent>
      </Card>

      <Card className="rounded-[34px]">
        <CardHeader className="space-y-3">
          <Badge variant="outline">Résumé</Badge>
          <CardTitle className="text-3xl">Votre sélection</CardTitle>
          <CardDescription>
            Un aperçu clair du rendez-vous avant validation.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="grid gap-4">
            <SummaryItem
              icon={<MapPin className="size-4" />}
              label="Salon"
              value={selectedLocation || "Choisissez un salon"}
            />
            <SummaryItem
              icon={<Scissors className="size-4" />}
              label="Prestation"
              value={getServiceBySlug(selectedService)?.name ?? activeService?.name ?? "À sélectionner"}
            />
            <SummaryItem
              icon={<CalendarDays className="size-4" />}
              label="Date"
              value={bookingDate || "Choisissez une date"}
            />
            <SummaryItem
              icon={<Clock3 className="size-4" />}
              label="Créneau"
              value={effectiveBookingTime || "Choisissez un créneau"}
            />
            <SummaryItem
              icon={<UserRound className="size-4" />}
              label="Client"
              value={customerName || "Votre nom apparaîtra ici"}
            />
            <SummaryItem
              icon={<Phone className="size-4" />}
              label="Tarif"
              value={activeService ? formatPrice(activeService.price) : "-"}
            />
          </div>

          <div className="rounded-[24px] border border-white/8 bg-white/3 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-primary/80">
              Engagement Maison Noir
            </p>
            <p className="mt-3 text-sm leading-7">
              Confirmation manuelle rapide, ponctualité, et prise en charge dans un
              cadre calme et raffiné.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SummaryItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[22px] border border-white/8 bg-white/3 px-4 py-4">
      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <span className="flex size-9 items-center justify-center rounded-full border border-white/8 bg-black/30 text-primary">
          {icon}
        </span>
        {label}
      </div>
      <span className="text-right text-sm font-medium text-foreground">{value}</span>
    </div>
  );
}
