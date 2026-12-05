/**
 * Volt Caddy Pro-L storefront copy (voltcaddy.ca home + technologies pages).
 *
 * Sources: Pro-L spec sheet + owner manual (public/volt/manuals/pro-l-owner-manual.pdf).
 * Range (36-45 holes) per the owner. The product page description lives in the
 * database (supabase/migrations/0051_volt_caddy_pro_l.sql, editable in admin).
 */
import { VOLT_PRO_L_SLUG } from "@/lib/site/config";

export const PRO_L_SLUG = VOLT_PRO_L_SLUG;
export const PRO_L_HREF = `/products/${VOLT_PRO_L_SLUG}`;
export const PRO_L_NAME = "Volt Caddy Pro-L";
export const PRO_L_MANUAL_PDF = "/volt/manuals/pro-l-owner-manual.pdf";
export const PRO_L_MANUAL_COVER = "/volt/manuals/pro-l-owner-manual.jpg";

export type ProLColor = {
  name: "Black" | "Silver" | "Orange";
  swatch: string;
  image: string;
};

export const PRO_L_COLORS: readonly ProLColor[] = [
  { name: "Black", swatch: "#1f2124", image: "/catalog/volt/pro-l-01-sq.webp" },
  { name: "Silver", swatch: "#c7cbd1", image: "/catalog/volt/pro-l-02-sq.webp" },
  { name: "Orange", swatch: "#f26a1b", image: "/catalog/volt/pro-l-03-sq.webp" },
];

export const PRO_L_HERO = {
  eyebrow: "Volt Caddy Pro-L",
  title: "The remote golf cart that conquers the hills.",
  body: "Twin geared brushless motors pull the Pro-L up slopes that stall ordinary electric carts. It stays steady on side hills, weighs just 15.5 kg, and goes 36 to 45 holes on a single charge.",
};

/** Headline numbers for the stats strip. */
export const PRO_L_STATS: readonly { value: string; label: string }[] = [
  { value: "40°", label: "Climbing capacity" },
  { value: "36–45", label: "Holes per charge" },
  { value: "15.5 kg", label: "Total weight" },
  { value: "12 km/h", label: "Top speed" },
];

export const PRO_L_LIFESTYLE = {
  image: "/catalog/volt/pro-l-life-01-wide.webp",
  alt: "Volt Caddy Pro-L remote electric golf push cart on a hillside",
  title: "Built for hilly courses.",
  body: "Up to 81.8 Nm of torque and a 40° climbing rating mean the Pro-L keeps its pace on the steep holes, so you walk up the hill, not push.",
};

export const PRO_L_FEATURES_HEADING = "Power where you need it. Nothing you don't.";

export type ProLFeature = { title: string; body: string; image: string; alt: string };

export const PRO_L_FEATURES: readonly ProLFeature[] = [
  {
    title: "Climbs better than other e-carts",
    body: "Twin 180W geared brushless motors (754W peak) deliver up to 81.8 Nm of torque and are rated for slopes up to 40°. Where many electric carts slow down or stall, the Pro-L keeps climbing.",
    image: "/catalog/volt/pro-l-life-02-sq.webp",
    alt: "Volt Caddy Pro-L climbing a grassy slope",
  },
  {
    title: "Stable on every lie",
    body: "A wide three-wheel stance, 12-inch wheels, and clip-on anti-tip support wheels keep the cart planted on side slopes, steep descents, and rough ground.",
    image: "/catalog/volt/pro-l-12-sq.webp",
    alt: "Volt Caddy Pro-L anti-tip support wheel",
  },
  {
    title: "Lightweight and folds in seconds",
    body: "Just 15.5 kg including the drive and accessories. Press the red release, fold, and it packs down to 80 × 53 × 38 cm for the trunk.",
    image: "/catalog/volt/pro-l-07-sq.webp",
    alt: "Volt Caddy Pro-L folded",
  },
  {
    title: "36 to 45 holes per charge",
    body: "The 36V 7Ah (255.5 Wh) lithium battery clicks out from under the frame for charging in 3 to 4 hours. It weighs only 1.5 kg.",
    image: "/catalog/volt/pro-l-09-sq.webp",
    alt: "Volt Caddy Pro-L battery sliding out of the frame",
  },
  {
    title: "Full remote control",
    body: "Go, stop, reverse, and steer from the fairway. Send the cart ahead 15, 30, or 60 m, switch on high-speed mode, or flip to manual mode and push it like a regular cart.",
    image: "/catalog/volt/pro-l-11-sq.webp",
    alt: "Volt Caddy Pro-L remote control",
  },
  {
    title: "Charge your phone on the course",
    body: "Dual USB Type-C ports on the battery keep your phone or rangefinder topped up. IP54 water and dust protection handles wet mornings.",
    image: "/catalog/volt/pro-l-10-sq.webp",
    alt: "Volt Caddy Pro-L lithium battery pack with USB Type-C ports",
  },
];

export const PRO_L_SPECS: readonly { label: string; value: string }[] = [
  { label: "Motors", value: "2 × 180W geared brushless (754W peak)" },
  { label: "Torque", value: "18 Nm × 2 (81.8 Nm peak)" },
  { label: "Climbing capacity", value: "Up to 40°" },
  { label: "Range", value: "36–45 holes per charge" },
  { label: "Battery", value: "36V 7Ah lithium (255.5 Wh), removable" },
  { label: "Charging time", value: "3–4 hours" },
  { label: "Top speed", value: "12 km/h" },
  { label: "Remote distance presets", value: "15, 30, 60 m" },
  { label: "Wheels", value: "12-inch" },
  { label: "Weight", value: "15.5 kg (battery 1.5 kg)" },
  { label: "Unfolded size", value: "115 × 75 × 132 cm" },
  { label: "Folded size", value: "80 × 53 × 38 cm" },
  { label: "Water resistance", value: "IP54" },
  { label: "Colours", value: "Black, Silver, Orange" },
];

export const PRO_L_IN_THE_BOX: readonly string[] = [
  "Pro-L cart frame with front swivel wheel and motor unit",
  "36V lithium battery",
  "Battery charger and cable",
  "Remote control with cover and Type-C charging cable",
  "Anti-tip support wheels (1 pair)",
  "Cup holder",
  "Umbrella holder",
];

export const PRO_L_GALLERY: readonly { src: string; alt: string }[] = [
  { src: "/catalog/volt/pro-l-life-04-sq.webp", alt: "Volt Caddy Pro-L on the course" },
  { src: "/catalog/volt/pro-l-04-sq.webp", alt: "Volt Caddy Pro-L front three-quarter view" },
  { src: "/catalog/volt/pro-l-life-03-sq.webp", alt: "Volt Caddy Pro-L in the rough" },
  { src: "/catalog/volt/pro-l-08-sq.webp", alt: "Volt Caddy Pro-L handle console" },
];

export const PRO_L_TECH_INTRO =
  "What makes the Pro-L climb harder, sit steadier, and weigh less than a typical electric push cart.";
