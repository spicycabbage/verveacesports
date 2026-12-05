import Link from "next/link";
import Image from "next/image";
import type { ProductWithDefaultVariant } from "@/lib/catalog/variants";
import type { Dictionary } from "@/lib/i18n/messages/types";
import type { SiteConfig } from "@/lib/site/config";
import { formatPrice } from "@/lib/utils/format";
import {
  PRO_L_COLORS,
  PRO_L_FEATURES,
  PRO_L_FEATURES_HEADING,
  PRO_L_GALLERY,
  PRO_L_HERO,
  PRO_L_HREF,
  PRO_L_IN_THE_BOX,
  PRO_L_LIFESTYLE,
  PRO_L_NAME,
  PRO_L_SPECS,
  PRO_L_STATS,
} from "@/lib/content/volt-pro-l";

/** voltcaddy.ca home: a single-product landing page for the Pro-L. */
export function VoltHome({
  site,
  dict,
  featured,
}: {
  site: SiteConfig;
  dict: Dictionary;
  featured: ProductWithDefaultVariant[];
}) {
  const product = featured[0];
  const href = product ? `/products/${product.slug}` : PRO_L_HREF;
  const price = product ? formatPrice(product.defaultPriceCad) : null;

  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            {PRO_L_HERO.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">{PRO_L_HERO.title}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            {PRO_L_HERO.body}
          </p>

          <div className="mt-6 flex items-center gap-3" aria-label="Available colours">
            {PRO_L_COLORS.map((c) => (
              <span key={c.name} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span
                  className="size-5 rounded-full border border-black/15 shadow-inner"
                  style={{ backgroundColor: c.swatch }}
                  aria-hidden
                />
                {c.name}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={href}
              className="inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground"
            >
              {`Shop the ${PRO_L_NAME.replace("Volt Caddy ", "")}`}
            </Link>
            {price ? (
              <span className="text-lg font-semibold">
                {price} <span className="text-sm font-normal text-muted-foreground">CAD</span>
              </span>
            ) : null}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{dict.site.voltDescription}</p>
        </div>

        <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
          <Image
            src={PRO_L_COLORS[0].image}
            alt={`${PRO_L_NAME} remote electric golf push cart`}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4">
        <dl className="mb-10 grid grid-cols-2 divide-border overflow-hidden rounded-xl border border-border md:grid-cols-4 md:divide-x">
          {PRO_L_STATS.map((s) => (
            <div key={s.label} className="px-4 py-5 text-center">
              <dt className="text-xs uppercase tracking-wide text-muted-foreground">{s.label}</dt>
              <dd className="mt-1 text-2xl font-bold tracking-tight md:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          {PRO_L_COLORS.map((c) => (
            <Link
              key={c.name}
              href={href}
              className="group overflow-hidden rounded-xl border border-border bg-white"
            >
              <div className="relative aspect-square">
                <Image
                  src={c.image}
                  alt={`${PRO_L_NAME} in ${c.name}`}
                  fill
                  sizes="(max-width: 768px) 33vw, 400px"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="border-t border-border px-3 py-2 text-center text-sm font-medium text-neutral-900">
                {c.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative mt-16 overflow-hidden">
        <div className="relative aspect-[16/9] max-h-[640px] w-full md:aspect-[21/9]">
          <Image
            src={PRO_L_LIFESTYLE.image}
            alt={PRO_L_LIFESTYLE.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-4 pb-8 md:pb-14">
            <h2 className="max-w-2xl text-2xl font-bold tracking-tight text-white md:text-4xl">
              {PRO_L_LIFESTYLE.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/85 md:text-base">{PRO_L_LIFESTYLE.body}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="mb-8 text-2xl font-bold tracking-tight md:text-3xl">
          {PRO_L_FEATURES_HEADING}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRO_L_FEATURES.map((f) => (
            <div key={f.image} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative aspect-[4/3] bg-white">
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {PRO_L_GALLERY.map((g) => (
            <div key={g.src} className="relative aspect-square overflow-hidden rounded-xl bg-white">
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-muted/40">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Specifications</h2>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {PRO_L_SPECS.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="text-right font-medium">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col items-start justify-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              {site.name}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{PRO_L_NAME}</h2>
            <h3 className="mt-6 text-sm font-semibold">In the box</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {PRO_L_IN_THE_BOX.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-6 max-w-md text-sm text-muted-foreground">
              Free shipping in Canada on orders over {formatPrice(site.freeShippingOver)} CAD. Free
              30-day returns.
            </p>
            <Link
              href={href}
              className="mt-6 inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground"
            >
              {`Shop the ${PRO_L_NAME.replace("Volt Caddy ", "")}`}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
