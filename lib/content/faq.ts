import { SITES, type SiteId } from "@/lib/site/config";

export type FaqImage = {
  src: string;
  alt: string;
  caption?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
  images?: FaqImage[];
};

export type FaqSection = {
  title: string;
  items: FaqItem[];
};

function applyFaqTokens(text: string, siteId: SiteId): string {
  const site = SITES[siteId];
  return text
    .replaceAll("{{supportEmail}}", site.supportEmail)
    .replaceAll("{{freeShippingOver}}", String(site.freeShippingOver));
}

export const FAQ_SECTIONS: FaqSection[] = [
  {
    title: "Orders & shipping",
    items: [
      {
        question: "Where do you ship?",
        answer:
          "We ship to addresses in the United States and Canada. Shipping rates and estimated delivery times are calculated at checkout based on your location and order total.",
      },
      {
        question: "Is shipping free?",
        answer:
          "Orders of ${{freeShippingOver}} CAD or more qualify for free standard shipping within the USA and Canada. Smaller orders display the shipping fee before you pay.",
      },
      {
        question: "When will my order arrive?",
        answer:
          "Most in-stock orders ship within 1–3 business days. Delivery times depend on your carrier and destination — you'll receive tracking information by email once your order ships.",
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "Contact us at {{supportEmail}} as soon as possible if you need to change your shipping address or cancel. We can usually help before the order ships; once it leaves our warehouse, changes may not be possible.",
      },
    ],
  },
  {
    title: "Returns & warranty",
    items: [
      {
        question: "What is your return policy?",
        answer:
          "Unused items in original packaging may be returned within 30 days of delivery for a refund to your original payment method. Open-box or used gear may be eligible for store credit — email {{supportEmail}} with your order number to start a return.",
      },
      {
        question: "How do I start a return?",
        answer:
          "Email {{supportEmail}} with your order number and the items you'd like to return. We'll send return instructions and a shipping label when applicable.",
      },
      {
        question: "Are BleeqUp, MGI, and Motocaddy products covered by warranty?",
        answer:
          "Manufacturer warranties apply to eligible products. We're an authorized retailer for BleeqUp, MGI, and Motocaddy — contact us with your proof of purchase and we'll help coordinate warranty service with the brand when needed.",
      },
    ],
  },
  {
    title: "Products & pricing",
    items: [
      {
        question: "What do you sell?",
        answer:
          "VerveaceSports is a multi-brand sporting goods store. We sell BleeqUp Rover and Ranger AI sports camera glasses and accessories, Volt Caddy Pro-L and Pro-S remote electric golf push carts, plus MGI and Motocaddy electric golf trolleys, caddies, and related golf gear.",
      },
      {
        question: "Are you an authorized dealer?",
        answer:
          "Yes. VerveaceSports is an authorized retailer for BleeqUp AI camera glasses and MGI & Motocaddy electric golf trolleys, caddies, and accessories. We are not the BleeqUp manufacturer website (bleequp.com).",
      },
      {
        question: "What BleeqUp glasses do you offer?",
        answer:
          "We carry BleeqUp Rover (ZEISS and Bundle, plus Rover Power Plus and Rover lenses) and BleeqUp Ranger (Standard Lens, Lenses by Zeiss, Ultimate Bundle) plus shared accessories such as Power Plus, Bluetooth Controller, Magnetic Charging Wire, swappable lenses, and a Prescription service. Open each product page for current variants and CAD pricing.",
      },
      {
        question: "Is this the same as BleeqUp Canada (ca.bleequp.com)?",
        answer:
          "No. VerveaceSports.com is our multi-brand USA & Canada store (BleeqUp + MGI + Motocaddy). BleeqUp Canada at ca.bleequp.com is a separate Canada-only BleeqUp storefront with CAD pricing. Orders and accounts are separate between the two sites.",
      },
      {
        question: "Why are prices in CAD?",
        answer:
          "Every price and checkout total is in Canadian dollars (CAD). You'll be charged in CAD regardless of shipping country.",
      },
      {
        question: "What if an item is out of stock?",
        answer:
          "Sold-out variants are marked on the product page. You can sign in and check back later, or contact us if you'd like help finding an alternative or estimating restock timing.",
      },
    ],
  },
  {
    title: "Account, loyalty & referrals",
    items: [
      {
        question: "Do I need an account to order?",
        answer:
          "You need a free account to complete checkout. Sign up with email or Google — your order history, loyalty balance, and saved profile details live under Account.",
      },
      {
        question: "How do loyalty points work?",
        answer:
          "Earn 1 point for every $1 spent on eligible purchases. Redeem 100 points for $1 off at checkout. View your balance and history under Account → Loyalty.",
      },
      {
        question: "How do referral rewards work?",
        answer:
          "Share your personal referral link from Account → Referrals. When a friend creates an account and completes a qualifying purchase, you both earn bonus loyalty points.",
      },
    ],
  },
  {
    title: "Payment & support",
    items: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept major credit and debit cards through Stripe. Your full card number is never stored on our servers.",
      },
      {
        question: "Can I use a promo code?",
        answer:
          "Yes — enter your code on the Your Cart page before checkout. Only one promo code applies per order. Codes must be active and meet any minimum order requirements shown in the promotion.",
      },
      {
        question: "How do I contact support?",
        answer:
          "Email {{supportEmail}} with your order number and question. We typically respond within one business day.",
      },
    ],
  },
];

/** Canada-only BleeqUp storefront FAQ (CAD, ships Canada, Bleeq products only). */
export const BLEEQ_CA_FAQ_SECTIONS: FaqSection[] = [
  {
    title: "Orders & shipping",
    items: [
      {
        question: "Where do you ship?",
        answer:
          "We ship to addresses in Canada only. Shipping rates and estimated delivery times are calculated at checkout based on your province and order total. All prices are in Canadian dollars (CAD).",
      },
      {
        question: "Is shipping free?",
        answer:
          "Orders of ${{freeShippingOver}} CAD or more qualify for free standard shipping within Canada. Smaller orders display the shipping fee before you pay.",
      },
      {
        question: "When will my order arrive?",
        answer:
          "Most in-stock orders ship within 1–3 business days. Delivery within Canada typically takes a few additional business days depending on your province and carrier. You'll get tracking by email once the order ships.",
      },
      {
        question: "Do you ship to the United States?",
        answer:
          "This storefront ships within Canada only. For USA shipping (and golf / other brands), shop at VerveaceSports.com.",
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "Email {{supportEmail}} as soon as possible with your order number if you need to change the shipping address or cancel. We can usually help before the order ships; once it leaves our warehouse, changes may not be possible.",
      },
      {
        question: "Do I pay duties or import fees?",
        answer:
          "Orders fulfilled for Canadian delivery are handled as domestic Canada shipments. The total you see at checkout in CAD is what you're charged — no surprise US-import duties on these orders.",
      },
    ],
  },
  {
    title: "Returns & warranty",
    items: [
      {
        question: "What is your return policy?",
        answer:
          "Unused items in original packaging may be returned within 30 days of delivery for a refund to your original payment method. Open-box or used items may be eligible for store credit — email {{supportEmail}} with your order number to start a return.",
      },
      {
        question: "How do I start a return?",
        answer:
          "Email {{supportEmail}} with your Canadian order number and the items you'd like to return. We'll send return instructions and a shipping label when applicable.",
      },
      {
        question: "Are BleeqUp products covered by warranty?",
        answer:
          "Yes — manufacturer warranties apply to eligible BleeqUp products. We're an authorized BleeqUp retailer for Canada. Contact us with your proof of purchase and we'll help coordinate warranty service with BleeqUp when needed.",
      },
    ],
  },
  {
    title: "Products & pricing",
    items: [
      {
        question: "What do you sell?",
        answer:
          "This is a dedicated BleeqUp Canada storefront. We sell BleeqUp Rover and Ranger AI sports camera glasses and official accessories (Power Plus, Rover Power Plus, Bluetooth controller, lenses, charging cable, prescription options, and related wearables). We do not sell golf carts or other brands on this site.",
      },
      {
        question: "What BleeqUp glasses do you offer?",
        answer:
          "We carry BleeqUp Rover (ZEISS and Bundle, plus Rover Power Plus and Rover lenses) and BleeqUp Ranger (Standard Lens, Lenses by Zeiss, Ultimate Bundle) plus accessories such as Power Plus, Bluetooth Controller, Magnetic Charging Wire, swappable lenses, and a Prescription service. Open each product page for current CAD pricing and variants.",
      },
      {
        question: "Are you an authorized BleeqUp retailer?",
        answer:
          "Yes. This site is operated as an authorized BleeqUp retailer for the Canadian market. It is not the official BleeqUp manufacturer website (bleequp.com).",
      },
      {
        question: "Is this the same as VerveaceSports.com?",
        answer:
          "No. ca.bleequp.com is BleeqUp Canada — BleeqUp products only, CAD, ships within Canada. VerveaceSports.com is a separate multi-brand store (BleeqUp + MGI + Motocaddy) that ships to the USA and Canada. Orders and accounts are separate.",
      },
      {
        question: "Why are prices in CAD?",
        answer:
          "This storefront is Canada-only. Every price and checkout total is in Canadian dollars (CAD). You'll be charged in CAD through our Canadian Stripe account.",
      },
      {
        question: "What if an item is out of stock?",
        answer:
          "Sold-out variants are marked on the product page. Sign in and check back later, or email {{supportEmail}} if you'd like help with an alternative or restock timing.",
      },
    ],
  },
  {
    title: "Account, loyalty & referrals",
    items: [
      {
        question: "Do I need an account to order?",
        answer:
          "Yes — a free account is required to complete checkout. Sign up with email or Google. Your Canadian orders, loyalty balance, and profile live under Account.",
      },
      {
        question: "How do loyalty points work?",
        answer:
          "Earn 1 point for every $1 CAD spent on eligible purchases. Redeem 100 points for $1 CAD off at checkout. View your balance under Account → Loyalty.",
      },
      {
        question: "How do referral rewards work?",
        answer:
          "Share your personal referral link from Account → Referrals. When a friend creates an account and completes a qualifying purchase on this storefront, you both earn bonus loyalty points.",
      },
    ],
  },
  {
    title: "Payment & support",
    items: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept major credit and debit cards through Stripe, charged in CAD. Your full card number is never stored on our servers.",
      },
      {
        question: "Can I use a promo code?",
        answer:
          "Yes — enter your code on the Your Cart page before checkout. Only one promo code applies per order. Codes must be active and meet any minimum order requirements shown in the promotion.",
      },
      {
        question: "How do I contact support?",
        answer:
          "Email {{supportEmail}} with your order number and question. We typically respond within one business day. Mention that your order is from the BleeqUp Canada storefront so we can help faster.",
      },
    ],
  },
];

const VOLT_CA_FAQ_SECTIONS: FaqSection[] = [
  {
    title: "Performance",
    items: [
      {
        question: "How many holes does the Pro-L get on one charge?",
        answer:
          "36 to 45 holes on a full charge. Steep, hilly courses and heavier bags use more power than flat terrain.",
      },
      {
        question: "How steep a hill can the Pro-L climb?",
        answer:
          "It is rated for slopes up to 40 degrees. Twin 180W geared brushless motors (754W peak) deliver up to 81.8 Nm of torque, so it keeps climbing where many electric carts slow down.",
      },
      {
        question: "How stable is it on side slopes and descents?",
        answer:
          "The Pro-L sits on a wide three-wheel base with 12-inch wheels, and it comes with a pair of anti-tip support wheels for steep or uneven ground.",
      },
      {
        question: "How much does it weigh, and how small does it fold?",
        answer:
          "15.5 kg including the drive and accessories (the battery is 1.5 kg). Folded, it measures 80 × 53 × 38 cm.",
      },
      {
        question: "How fast does it go?",
        answer:
          "Up to 12 km/h. Hold the high-speed button on the remote for 3 seconds to enter high-speed mode (the indicator turns solid blue); hold it again for 3 seconds to exit.",
      },
      {
        question: "Can I use it in the rain?",
        answer:
          "It is rated IP54 for water and dust, so light rain is fine, but limit exposure where you can. Never clean the motor unit with a pressure washer.",
      },
    ],
  },
  {
    title: "Battery & charging",
    items: [
      {
        question: "How long does the battery take to charge?",
        answer:
          "3 to 4 hours. Plug the charger into the motor unit: its light turns red while charging and green when full. Unplug it once charging is complete.",
      },
      {
        question: "How do I remove and install the battery?",
        answer:
          "Always power the unit off first. To remove it, push the spring button and take out the battery as it pops out. To install, position the battery on the bottom of the motor unit opposite the lock button and push the handle down until it connects. Make sure it is locked before you play.",
      },
      {
        question: "What does the battery light mean?",
        answer:
          "Steady light: above 30%. Slow flashing: 10–30%. Fast flashing: 10% or less. Below 30% the cart enters power-saving mode and limits its speed. On steep climbs or descents the reading can jump around, then returns to normal on flat ground.",
      },
      {
        question: "Can I charge my phone from the cart?",
        answer: "Yes. The battery has dual USB Type-C ports for phones and other devices.",
      },
      {
        question: "Does the battery need charging during winter storage?",
        answer:
          "Store the battery in a cool, dry place at room temperature and charge it at least once every 90 days when it is not in use. The same goes for the remote.",
      },
    ],
  },
  {
    title: "Remote control",
    items: [
      {
        question: "How do I turn the remote on and off?",
        answer:
          "Press the power button 2 times to turn it on. Press and hold it for 2 seconds to turn it off. The remote goes to sleep after 15 minutes of inactivity.",
      },
      {
        question: "How do I pair the remote with the cart?",
        answer:
          "Turn on the remote, then press the power button on the motor unit. While the light flashes (about 3 seconds), hold the M and □ buttons together for 3 seconds. A flashing indicator confirms the remote is paired.",
      },
      {
        question: "Can the cart drive ahead on its own?",
        answer:
          "Yes. Programmed distance sends the cart 15, 30, or 60 m ahead with one press.",
      },
      {
        question: "What is manual mode?",
        answer:
          "Press M on the remote to switch between remote-control mode and manual mode. Use manual mode to push the cart yourself in tight, busy, or dangerous areas.",
      },
      {
        question: "What happens if the cart goes out of range?",
        answer:
          "Power to the motors is cut automatically until the remote is back in range.",
      },
      {
        question: "The cart isn't responding to the remote. What should I try?",
        answer:
          "Check that the remote is on (press the power button 2 times if it went to sleep), press M to make sure it isn't in manual mode, re-pair it by holding M + □ for 3 seconds, and charge the remote. If the cart won't start at all, charge the main battery and reconnect it to the motor unit.",
      },
    ],
  },
  {
    title: "Warranty & service",
    items: [
      {
        question: "What is the warranty?",
        answer:
          "24 months on cart parts and the battery charger. 12 months on the lithium battery and on the motor and control unit. Accidental damage, misuse, water damage, and commercial use are not covered.",
      },
      {
        question: "Where is the serial number?",
        answer:
          "On the bottom of the motor unit. Have it ready when you contact us for service.",
      },
      {
        question: "Where can I get the manual?",
        answer: "Download the Pro-L owner's manual from the User Manual page.",
      },
    ],
  },
];

export function faqSectionsForSite(siteId: SiteId): FaqSection[] {
  let sections: FaqSection[];
  switch (siteId) {
    case "bleeq-ca":
      sections = BLEEQ_CA_FAQ_SECTIONS;
      break;
    case "volt-ca":
      sections = VOLT_CA_FAQ_SECTIONS;
      break;
    case "verveace":
      sections = FAQ_SECTIONS;
      break;
    default: {
      const _exhaustive: never = siteId;
      return _exhaustive;
    }
  }
  return sections.map((section) => ({
    ...section,
    items: section.items.map((item) => ({
      ...item,
      answer: applyFaqTokens(item.answer, siteId),
    })),
  }));
}
