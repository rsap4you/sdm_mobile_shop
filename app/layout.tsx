
import "./globals.css";
import { Bricolage_Grotesque } from "next/font/google";
import { AuthProvider } from "@/lib/auth";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import GoogleTranslate from "@/components/GoogleTranslate"; // add this

const f = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--f",
});

export const metadata = {
  title: "SDM Mobile Repair, Vatva Ahmedabad",
  description:
    "Mobile repair and accessories in Vatva, Ahmedabad. Screen, battery, water damage and unlock for all brands.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function L({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={f.variable}>
        <AuthProvider>
          <Preloader />
          <Nav />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
