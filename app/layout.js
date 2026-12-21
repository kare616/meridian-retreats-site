import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

const SITE = "https://meridian-retreats-site.vercel.app";
const DESC = "Three intimate luxury retreats in Sri Lanka: Vespera Reserve, The Ridge and The Dune. Three destinations, one philosophy of making every moment personal.";

export const metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Meridian Retreats",
    title: "Meridian Retreats | The art of being somewhere extraordinary",
    description: DESC,
    images: [{ url: "/img/vespera-aerial.jpg", width: 1344, height: 756, alt: "Aerial view of Vespera Reserve, a Meridian Retreats property in Sri Lanka" }],
  },
  twitter: { card: "summary_large_image" },
  title: { default: "Meridian Retreats | The art of being somewhere extraordinary", template: "%s | Meridian Retreats" },
  description: "Three intimate luxury retreats in Sri Lanka: Vespera Reserve, The Ridge and The Dune. Three destinations, one philosophy of making every moment personal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
