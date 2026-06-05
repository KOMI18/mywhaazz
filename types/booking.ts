export type BookingType =
  | "CAPACITY_RECURRENT"
  | "TIME_SLOT"
  | "CAPACITY"
  | "DATE_RANGE";

export type TimeSlot = {
  specificDate: string;
  startTime: string;
  endTime: string;
  maxCapacity: number;
};
export interface RessourceDTO {
    success:  boolean;
    message:  string;
    resource: Resource;
}
export interface Booking {
  id: string;
  clientName: string;
  clientPhone: string;
  serviceTitle: string;
  date: Date;
  timeSlot: string;
  price: number;
  status: "CONFIRMED" | "PENDING" | "CANCELLED";
  paymentStatus: "PAID" | "UNPAID";
}

export interface Resource {
    id:             string;
    title:          string;
    agentId:        string;
    description:    string;
    price:          number;
    bookingType:    string;
    duration:       number;
    maxCapacity:    number;
    availabilities: Partial<Availability>[];
}

export interface Availability {
    id:                 string;
    bookableResourceId: string;
    dayOfWeek:          number ;
    startTime:          string;
    endTime:            string;
    specificDate:       string;
    maxCapacity:        number;
    isUnavailableBlock: boolean;
    blockStartDate:     Date | null;
    blockEndDate:       Date | null;
}

