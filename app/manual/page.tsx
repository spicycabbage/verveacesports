import type { Metadata } from "next";
import Image from "next/image";
import { VoltArticle } from "@/components/volt/VoltArticle";
import { requireVoltSite } from "@/lib/site/require-volt";
import { PRO_L_MANUAL_COVER, PRO_L_MANUAL_PDF } from "@/lib/content/volt-pro-l";

export async function generateMetadata(): Promise<Metadata> {
  await requireVoltSite();
  return {
    title: "User Manual",
    description:
      "Volt Caddy Pro-L owner manual and user guide: folding, battery, remote pairing, charging, warranty, and troubleshooting.",
    alternates: { canonical: "/manual" },
  };
}

const TOPICS = [
  "Unboxing and components",
  "Folding and unfolding the cart",
  "Connecting and removing the battery",
  "Installing the anti-tip support wheels",
  "Starting the Pro-L and reading the battery indicator",
  "Charging and maintenance",
  "Pairing the remote control",
  "Warranty, safety features, and troubleshooting",
] as const;

export default async function ManualPage() {
  await requireVoltSite();

  return (
    <VoltArticle title="User Manual" intro="Volt Caddy Pro-L Owner's Manual & User Guide.">
      <section className="grid items-start gap-6 sm:grid-cols-[220px_1fr]">
        <a href={PRO_L_MANUAL_PDF} target="_blank" rel="noopener" className="block">
          <Image
            src={PRO_L_MANUAL_COVER}
            alt="Volt Caddy Pro-L owner's manual cover"
            width={641}
            height={910}
            sizes="220px"
            className="h-auto w-full rounded-md border border-border shadow-sm"
          />
        </a>
        <div>
          <a
            href={PRO_L_MANUAL_PDF}
            download
            className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            Download the Pro-L manual (PDF, 6.9 MB)
          </a>
          <p className="mt-4 font-medium text-foreground">Inside the manual:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {TOPICS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>
    </VoltArticle>
  );
}
