
import {
  FaSquareInstagram,
  FaSquareFacebook,
  FaSquareYoutube,
  FaSquareWhatsapp,
} from "react-icons/fa6";

export const SHOP = {
  name: "Shree Dhandai Mata Mobile",
  short: "SDM Mobile",
  owner: "Pratik Patil",
  phone: "7433807964",owner2: "Viresh", 
  phone2: "8264008135",
  wa: "https://wa.me/917433807964",
  wa2: "https://wa.me/8856998493",
  youtube: "https://www.youtube.com/@SDM2436",
  insta: "https://instagram.com/shreedhandaimatamobile",
  facebook: "https://www.facebook.com/share/1DsjMztp4F/?mibextid=wwXIfr",

  address:
    "Shop No 07, Ground Floor, Shyam Avenue, Opp. Navjivan Flat, Nr. Radhe Park, Old Asopalav Society Road, Vatva, Ahmedabad - 382440",
};

export const SOCIALS = [
  { label: "WhatsApp", href: SHOP.wa, Icon: FaSquareWhatsapp, color: "#25D366" },
  { label: "Instagram", href: SHOP.insta, Icon: FaSquareInstagram, color: "#E4405F" },
  { label: "YouTube", href: SHOP.youtube, Icon: FaSquareYoutube, color: "#FF0000" },
  { label: "Facebook", href: SHOP.facebook, Icon: FaSquareFacebook, color: "#1877F2" },
];

export const ISSUES = [
  "Broken Front Glass",
  "Display (Combo) Repair",
  "Water Damage Phone",
  "Phone Unlock",
  "iPhone Front Glass",
  "iPhone Back Glass",
  "iPhone Battery Replacement",
  "Android Phone Battery Replacement",
  "Speaker Problem",
  "Mic Problem",
  "Charging Socket Repair",
  "Phone Not Turning On",
  "Other",
];

export const ISSUE_ICONS: Record<string, string> = {
  "Broken Front Glass": "🪟",
  "Display (Combo) Repair": "📱",
  "Water Damage Phone": "💧",
  "Phone Unlock": "🔓",
  "iPhone Front Glass": "🍎",
  "iPhone Back Glass": "📲",
  "iPhone Battery Replacement": "🔋",
  "Android Phone Battery Replacement": "🔋",
  "Speaker Problem": "🔊",
  "Mic Problem": "🎤",
  "Charging Socket Repair": "🔌",
  "Phone Not Turning On": "⚡",
  Other: "⚙️",
};

export const BRANDS = [
  "Apple",
  "Mi",
  "Samsung",
  "Vivo",
  "OnePlus",
  "Oppo",
  "Realme",
  "Motorola",
  "Nokia",
  "Honor",
  "Asus",
  "GooglePixel",
  "Poco",
  "Infinix",
  "iQOO",
  "Nothing",
  "Tecno",
  "Other",
];

export const BRAND_ICONS: Record<string, string> = {
  Apple: "/brands/apple.svg",
  Mi: "/brands/xiaomi.svg",
  Samsung: "/brands/samsung.svg",
  Vivo: "/brands/vivo.svg",
  OnePlus: "/brands/oneplus.svg",
  Oppo: "/brands/oppo.svg",
  Realme: "/brands/realme.svg",
  Motorola: "/brands/motorola.svg",
  Nokia: "/brands/nokia.svg",
  Honor: "/brands/honor.svg",
  Asus: "/brands/asus.svg",
  GooglePixel: "/brands/google.svg",
  Poco: "/brands/poco.svg",
  Infinix: "/brands/infinix.svg",
  iQOO: "/brands/iqoo.svg",
  Nothing: "/brands/nothing.svg",
  Tecno: "/brands/tecno.svg",
  Other: "/brands/other.svg",
};

export const STATUSES = [
  "received",
  "diagnosing",
  "in repair",
  "ready for pickup",
  "delivered",
];

export const STATUS_ICONS: Record<string, string> = {
  received: "📥",
  diagnosing: "🔍",
  "in repair": "🛠️",
  "ready for pickup": "✅",
  delivered: "🚚",
};
