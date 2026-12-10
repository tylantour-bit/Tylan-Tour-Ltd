import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const sans = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tylan Tour Ltd · Taxis, car rental, tours & safaris in Kigali, Rwanda",
  description:
    "Tylan Tour Ltd, Kigali: taxi services, car rentals, private drivers, airport transfers, tours, safaris and hotel booking across Rwanda. Book on WhatsApp +250 781 423 146.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
