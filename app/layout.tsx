import type { Metadata } from "next";
import { Bitter, Oswald, Stardos_Stencil, Courier_Prime } from "next/font/google";
import "./globals.css";
import ClientLayout from "@/components/ClientLayout";
import { CartProvider } from "@/context/CartContext";

const bitter = Bitter({
  subsets: ["latin"],
  variable: "--font-bitter",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const stardosStencil = Stardos_Stencil({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-stardos",
});

const courierPrime = Courier_Prime({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-courier",
});

export const metadata: Metadata = {
  title: "Boreal Botanicals | Wilderness Provisions",
  description: "Wilderness provisions and cannabis dispensary.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bitter.variable} ${oswald.variable} ${stardosStencil.variable} ${courierPrime.variable}`}>
      <body className="antialiased font-body bg-background-light text-secondary">
        <CartProvider>
          <ClientLayout>{children}</ClientLayout>
        </CartProvider>
      </body>
    </html>
  );
}
