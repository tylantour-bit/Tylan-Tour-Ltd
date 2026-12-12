export const PHONE_WA = "+250 781 423 146";
export const PHONE_WA_RAW = "250781423146";
export const PHONE_2 = "+250 788 214 418";
export const PHONE_2_RAW = "+250788214418";
export const EMAIL = "tylantour@gmail.com";

export function waLink(message: string) {
  return `https://wa.me/${PHONE_WA_RAW}?text=${encodeURIComponent(message)}`;
}

export type IconName =
  | "plane" | "taxi" | "key" | "wheel" | "route" | "briefcase" | "binoculars" | "map" | "bed";

export type Service = {
  name: string;
  detail: string;
  ask: string;
  icon: IconName;
};

export const drive: Service[] = [
  {
    name: "Airport transfers",
    icon: "plane",
    detail: "To and from Kigali International Airport",
    ask: "Hello Tylan Tour, I need an airport transfer. Date, time and flight: ",
  },
  {
    name: "Taxi services",
    icon: "taxi",
    detail: "Rides around Kigali",
    ask: "Hello Tylan Tour, I need a taxi. Pick-up place and time: ",
  },
  {
    name: "Car rentals",
    icon: "key",
    detail: "A car from our fleet, for as long as you need it",
    ask: "Hello Tylan Tour, I would like to rent a car. Dates and car: ",
  },
  {
    name: "Private drivers",
    icon: "wheel",
    detail: "A chauffeur for your day or your whole trip",
    ask: "Hello Tylan Tour, I would like a private driver. Dates and plans: ",
  },
  {
    name: "City & long-distance trips",
    icon: "route",
    detail: "Across Kigali and out of town",
    ask: "Hello Tylan Tour, I need a trip from ... to ... on ",
  },
  {
    name: "Business & official travel",
    icon: "briefcase",
    detail: "Meetings, delegations and events",
    ask: "Hello Tylan Tour, I need transport for business / official travel. Details: ",
  },
];

export const trip: Service[] = [
  {
    name: "Safari adventures",
    icon: "binoculars",
    detail: "Game drives and national parks",
    ask: "Hello Tylan Tour, I am interested in a safari. Dates and group size: ",
  },
  {
    name: "Tours & travel",
    icon: "map",
    detail: "Trips around Rwanda, planned with you",
    ask: "Hello Tylan Tour, I would like to plan a tour. Dates, group size and interests: ",
  },
  {
    name: "Hotel booking",
    icon: "bed",
    detail: "Accommodation found and booked for you",
    ask: "Hello Tylan Tour, I need help booking accommodation. Place and dates: ",
  },
];

export type Car = {
  model: string;
  /** How to name the vehicle in a sentence, e.g. "an SUV". */
  phrase: string;
  seats: string;
  good: string;
};

export const fleet: Car[] = [
  { model: "SUV", phrase: "an SUV", seats: "5–7", good: "Comfort on city and upcountry roads" },
  { model: "Van", phrase: "a van", seats: "7–14", good: "Families and groups with luggage" },
  { model: "Bus", phrase: "a bus", seats: "25–30", good: "Large groups, events and tours" },
];
