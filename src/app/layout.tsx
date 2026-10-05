import type { Metadata } from "next";
import { Baloo_2, Nunito, Noto_Nastaliq_Urdu } from "next/font/google";
import { MotionProvider } from "@/components/motion/motion-provider";
import { CartProvider } from "@/components/cart/cart-context";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import "./globals.css";

const bodyFont = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const headingFont = Baloo_2({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const urduFont = Noto_Nastaliq_Urdu({
  variable: "--font-nastaliq",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NIYYAH — Your Hajj Guide, Checklist & Savings Plan",
    template: "%s · NIYYAH",
  },
  description:
    "A free, illustrated Hajj and Umrah guide — every pillar, every day, the packing checklist, the do's and don'ts — plus lockable savings boxes that turn your Niyyah into a funded, dated plan.",
  keywords: [
    "Hajj guide",
    "Hajj and Umrah",
    "Hajj packing checklist",
    "Hajj steps",
    "Umrah guide",
    "Hajj savings box",
    "NIYYAH",
    "save for Hajj Pakistan",
    "Islamic savings tracker",
  ],
  openGraph: {
    title: "NIYYAH — Begin Your Journey to the House of Allah",
    description:
      "A free illustrated Hajj and Umrah guide, packing checklist and tips — plus savings boxes that turn intention into a funded plan.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} ${urduFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <MotionProvider>
          <CartProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <CartDrawer />
          </CartProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
