export type Market = {
  slug: string;
  name: string;
  openTime: string;
  closeTime: string;
};

// Placeholder market list purely for UI layout demonstration.
// No real results are associated with these entries.
export const MARKETS: Market[] = [
  { slug: "kalyan-morning", name: "Kalyan Morning", openTime: "09:30 AM", closeTime: "10:30 AM" },
  { slug: "kalyan", name: "Kalyan", openTime: "04:00 PM", closeTime: "06:10 PM" },
  { slug: "milan-morning", name: "Milan Morning", openTime: "10:30 AM", closeTime: "11:30 AM" },
  { slug: "milan-day", name: "Milan Day", openTime: "01:35 PM", closeTime: "02:35 PM" },
  { slug: "milan-night", name: "Milan Night", openTime: "09:00 PM", closeTime: "11:00 PM" },
  { slug: "rajdhani-day", name: "Rajdhani Day", openTime: "11:35 AM", closeTime: "12:35 PM" },
  { slug: "rajdhani-night", name: "Rajdhani Night", openTime: "09:00 PM", closeTime: "11:10 PM" },
  { slug: "main-bazar", name: "Main Bazar", openTime: "09:10 PM", closeTime: "11:35 PM" },
  { slug: "main-bazar-morning", name: "Main Bazar Morning", openTime: "11:15 AM", closeTime: "12:15 PM" },
  { slug: "time-bazar", name: "Time Bazar", openTime: "01:00 PM", closeTime: "02:00 PM" },
  { slug: "sridevi", name: "Sridevi", openTime: "11:35 AM", closeTime: "12:35 PM" },
  { slug: "sridevi-morning", name: "Sridevi Morning", openTime: "10:10 AM", closeTime: "11:10 AM" },
  { slug: "madhuri", name: "Madhuri", openTime: "11:45 AM", closeTime: "12:45 PM" },
  { slug: "maharani", name: "Maharani", openTime: "12:15 PM", closeTime: "02:15 PM" },
  { slug: "bombay-day", name: "Bombay Day", openTime: "01:50 PM", closeTime: "02:50 PM" },
  { slug: "supreme-morning", name: "Supreme Morning", openTime: "01:35 PM", closeTime: "02:35 PM" },
];

export function getMarket(slug: string): Market | undefined {
  return MARKETS.find((m) => m.slug === slug);
}
