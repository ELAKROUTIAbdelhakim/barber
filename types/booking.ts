export type BookingStatus = "pending" | "confirmed" | "cancelled";

export type BookingRecord = {
  id: string;
  customer_name: string;
  phone: string;
  location: string;
  service: string;
  booking_date: string;
  booking_time: string;
  note: string | null;
  status: BookingStatus;
  created_at: string;
};

export type BookingFormState = {
  success: boolean;
  message: string;
  errors?: Partial<
    Record<
      | "customer_name"
      | "phone"
      | "location"
      | "service"
      | "booking_date"
      | "booking_time",
      string
    >
  >;
};
