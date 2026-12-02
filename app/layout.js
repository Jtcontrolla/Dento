import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import Header from "@/components/navigation/Header";
import CartDrawer from "@/components/cart/CartDrawer";
import QuickView from "@/components/products/QuickView";
import Footer from "@/components/footer/Footer";
import { ScrollProgress, Toast } from "@/components/ui/Chrome";
import SmoothScroll from "@/components/ui/SmoothScroll";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "DENTO — Everyday Care. Extraordinary Smiles.",
    template: "%s · DENTO",
  },
  description:
    "Thoughtfully designed oral care for the everyday ritual that makes you smile. Discover DENTO Daily Care Toothpaste.",
};

export const viewport = {
  themeColor: "#003399",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-screen">
        <CartProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-frost">
            Skip to content
          </a>
          <SmoothScroll />
          <ScrollProgress />
          <Header />
          <main id="main" className="overflow-x-clip">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickView />
          <Toast />
        </CartProvider>
      </body>
    </html>
  );
}
