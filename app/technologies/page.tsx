import type { Metadata } from "next";
import Image from "next/image";
import { VoltArticle } from "@/components/volt/VoltArticle";
import { requireVoltSite } from "@/lib/site/require-volt";
import { PRO_L_FEATURES, PRO_L_SPECS, PRO_L_TECH_INTRO } from "@/lib/content/volt-pro-l";

export async function generateMetadata(): Promise<Metadata> {
  await requireVoltSite();
  return {
    title: "Technologies",
    description:
      "Volt Caddy Pro-L technology: twin geared brushless motors rated for 40° climbs, a 36–45 hole lithium battery, a stable three-wheel frame, and a 15.5 kg folding design.",
    alternates: { canonical: "/technologies" },
  };
}

export default async function TechnologiesPage() {
  await requireVoltSite();

  return (
    <VoltArticle title="Technologies" intro={PRO_L_TECH_INTRO}>
      {PRO_L_FEATURES.map((f) => (
        <section key={f.image}>
          <h2 className="text-lg font-semibold text-foreground">{f.title}</h2>
          <p className="mt-2">{f.body}</p>
          <div className="relative mt-4 aspect-square w-full overflow-hidden rounded-md bg-white sm:aspect-[4/3]">
            <Image
              src={f.image}
              alt={f.alt}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-contain"
            />
          </div>
        </section>
      ))}
      <section>
        <h2 className="text-lg font-semibold text-foreground">Specifications</h2>
        <dl className="mt-3 divide-y divide-border border-y border-border">
          {PRO_L_SPECS.map((s) => (
            <div key={s.label} className="flex justify-between gap-4 py-2">
              <dt>{s.label}</dt>
              <dd className="text-right font-medium text-foreground">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </VoltArticle>
  );
}
