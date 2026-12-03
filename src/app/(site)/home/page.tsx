import Image from "next/image";
import Link from "next/link";
import { StatCounter } from "@/components/ui/stat-counter";
import { LogoRows } from "@/components/ui/logo-rows";
import { ExportMap } from "@/components/export-map";
import { StatsBand } from "@/components/stats-band";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { IntroAnimation } from "@/components/intro-animation";

const customerLogos = [
  ["bhartia", "Bhartia Industries"],
  ["clean-mobility", "Clean Mobility Technologies"],
  ["dorset", "Dorset"],
  ["forvia", "Forvia"],
  ["futaba", "Futaba Industrial"],
  ["gates", "Gates"],
  ["hella", "Hella"],
  ["hero-motors", "Hero Motors"],
  ["motherson", "Motherson"],
  ["omega-seiki", "Omega Seiki"],
  ["padmini-vna", "Padmini VNA Mechatronics"],
  ["pricol", "Pricol"],
  ["quadsun-solar", "Quadsun Solar Solutions"],
  ["quality-needles", "Quality Needles"],
  ["uniparts", "Uniparts Group"],
].map(([slug, alt]) => ({ src: `/images/customers/${slug}.png`, alt }));

const floor = [
  { name: "CNC turning centres", note: "Chuck diameters to Ø200 mm", img: "/images/capabilities/machines/cnc-turning-center.jpg" },
  { name: "Sliding-head automats", note: "Small, complex parts at volume", img: "/images/capabilities/machines/petermann.jpg" },
  { name: "Vertical machining centres", note: "400×500×450 mm", img: "/images/capabilities/machines/vmc.jpg" },
  { name: "CNC 5-axis sliding head", note: "Live tooling, bar stock to Ø20 mm", img: "/images/capabilities/machines/cnc-5-axis-sliding-head.jpg" },
];

export default function Home() {
  return (
    <>
      <IntroAnimation />
      <HeroSlideshow />

      <section className="bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <p className="font-heading text-2xl font-bold leading-[1.3] text-ink [text-wrap:pretty]! md:text-[2.1rem]">
              Precision machined components for domestic and international buyers, manufactured in Faridabad, India
            and exported to the USA, Canada, UK and Indonesia.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-8">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm tracking-[0.1em] text-muted md:text-base">
              {["EST. 1989", "IATF 16949:2016", "ZED SILVER CERTIFIED", "MARUTI GREEN ZONE"].map((c) => (
                <li key={c} className="border-l-2 border-accent pl-3">
                  {c}
                </li>
              ))}
            </ul>
            <Link
              href="/products/#families"
              className="inline-flex flex-none items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-bold text-accent-ink transition-colors hover:bg-accent-hover"
            >
              View product families
            </Link>
          </div>
        </div>
      </section>

      <StatsBand />

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-heading max-w-[22ch] text-3xl font-bold text-ink md:text-4xl">
            Over 50 machines, one precision standard.
          </h2>
          <Link href="/capabilities/" className="text-sm font-bold text-accent hover:text-accent-hover">
            See all capabilities →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {floor.map((m) => (
            <figure key={m.name}>
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-panel">
                <Image src={m.img} alt={m.name} width={480} height={600} className="h-full w-full object-contain p-3" />
              </div>
              <figcaption className="mt-4">
                <span className="block font-semibold text-ink">{m.name}</span>
                <span className="block text-sm text-muted">{m.note}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="theme-dark bg-bg py-16 md:py-20 [&_.font-mono.mt-2]:text-accent">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="mb-3 font-mono text-xs tracking-[0.16em] text-accent">TRUSTED BY OEMs · EXPORTING WORLDWIDE</div>
            <h2 className="font-heading mb-4 text-3xl font-bold leading-[1.18] text-ink md:text-[2.4rem]">
              Supplying the names that build India, and exporting worldwide.
            </h2>
            <p className="mb-8 max-w-[44ch] text-body">
              Made in Faridabad and shipped to customers in the USA, Canada, the UK and Indonesia.
            </p>
            <div className="grid grid-cols-2 gap-y-6 [&>div]:px-5 [&>div:nth-child(even)]:border-l [&>div:nth-child(even)]:border-white/25">
              <StatCounter value={15} suffix="+" label="OEM CUSTOMERS" />
              <StatCounter value={4} label="EXPORT COUNTRIES" />
              <StatCounter value={1989} label="SUPPLYING SINCE" />
              <StatCounter value={100} suffix="%" label="OEM SUPPLIES" />
            </div>
          </div>
          <ExportMap className="h-auto w-full" />
        </div>
        <div className="mt-14">
          <LogoRows logos={customerLogos} />
        </div>
        <div className="mt-9 text-center">
          <Link href="/customers/" className="text-sm font-bold text-accent hover:text-accent-hover">
            See all customers →
          </Link>
        </div>
      </section>

      <section className="theme-dark bg-panel">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-20 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-3xl font-extrabold text-ink md:text-5xl">Send us your part.</h2>
            <p className="mt-3 text-body">Share your drawing and target volumes for an export sourcing plan.</p>
          </div>
          <Link
            href="/contact/"
            className="inline-flex flex-none items-center rounded-full bg-accent px-8 py-4 text-base font-bold text-accent-ink transition-colors hover:bg-accent-hover"
          >
            Request a quote
          </Link>
        </div>
      </section>
    </>
  );
}
