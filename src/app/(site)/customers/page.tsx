import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { LogoRows } from "@/components/ui/logo-rows";
import { MovingBorderButton } from "@/components/ui/moving-border";
import { MarketText, MarketOnly } from "@/components/market-text";

const customers = [
  { slug: "bhartia", name: "Bhartia Industries", color: "#e42d32" },
  { slug: "clean-mobility", name: "Clean Mobility Technologies", color: "#00759e" },
  { slug: "dorset", name: "Dorset", color: "#4a1058" },
  { slug: "forvia", name: "Forvia", color: "#1226ca" },
  { slug: "futaba", name: "Futaba Industrial", color: "#327d39" },
  { slug: "gates", name: "Gates", color: "#1a1a1a" },
  { slug: "hella", name: "Hella", color: "#fec802" },
  { slug: "hero-motors", name: "Hero Motors", color: "#e03832" },
  { slug: "motherson", name: "Motherson", color: "#d21d21" },
  { slug: "omega-seiki", name: "Omega Seiki", color: "#1f3d8b" },
  { slug: "padmini-vna", name: "Padmini VNA Mechatronics", color: "#30ac4c" },
  { slug: "pricol", name: "Pricol", color: "#1f71bb" },
  { slug: "quadsun-solar", name: "Quadsun Solar Solutions", color: "#065199" },
  { slug: "quality-needles", name: "Quality Needles", color: "#e76400" },
  { slug: "uniparts", name: "Uniparts Group", color: "#3a5582" },
];

const logos = customers.map((c) => ({ src: `/images/customers/${c.slug}.png`, alt: c.name }));

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        eyebrow={<MarketText dom="PROVEN AT SCALE" intl="KEY CUSTOMERS · 100% OEM SUPPLIES" />}
        title={<MarketText dom="The same standard trusted by India's biggest OEMs." intl="Trusted by India's OEMs." />}
      >
        <MarketText
          dom="Before we source or manufacture for you, this is the quality bar we already hold in daily production for India's largest industrial and automotive OEMs — the same process discipline we bring to your export program."
          intl="We supply directly to original equipment manufacturers across automotive, agriculture, construction and energy."
        />
      </PageHeader>

      <section className="theme-dark relative isolate overflow-hidden bg-bg py-14">
        <Image
          src="/images/capabilities/floor-1.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-dark/70 via-dark/35 to-dark/75" aria-hidden="true" />
        <div className="mb-6 text-center font-mono text-sm font-semibold tracking-[0.16em] text-accent [text-shadow:0_1px_3px_rgb(0_0_0/0.8)]">MADE ON THIS FLOOR FOR</div>
        <LogoRows logos={logos} single />
        <MarketOnly show="domestic">
          <p className="mx-auto mt-6 max-w-6xl px-6 text-center text-sm font-medium text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.8)]">
            Our established domestic OEM customer base, shown here as proof of scale and quality standard.
          </p>
        </MarketOnly>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5">
          {customers.map((c) => (
            <figure
              key={c.slug}
              className="flex flex-col items-center gap-3 rounded-xl border border-t-[6px] border-line bg-panel p-4 shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-md"
              style={{ borderTopColor: c.color }}
            >
              <Image src={`/images/customers/${c.slug}.png`} alt={c.name} width={120} height={50} className="h-11 w-full object-contain" />
              <figcaption className="text-center text-sm font-medium text-body">{c.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <MarketOnly show="domestic">
        <section className="theme-dark bg-bg">
          <div className="mx-auto max-w-6xl px-6 py-16 text-center">
            <div className="mb-3 font-mono text-xs tracking-[0.16em] text-accent">EXPORT MARKETS</div>
            <h2 className="font-heading mb-10 text-3xl font-bold text-ink">Serving customers across three continents.</h2>
            <ul className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-white/25">
              {["USA", "Canada", "UK", "Indonesia"].map((c) => (
                <li key={c} className="font-heading text-3xl font-extrabold text-ink md:text-4xl">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </MarketOnly>

      <section className="mx-auto max-w-2xl px-6 py-16 text-center">
        <h2 className="font-heading mb-3 text-2xl font-bold text-ink">Join our OEM customers.</h2>
        <p className="mb-7 text-body">Let&apos;s talk about your components.</p>
        <MovingBorderButton href="/contact/" borderRadius="0.75rem">
          Contact us
        </MovingBorderButton>
      </section>
    </>
  );
}
