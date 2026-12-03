import { StatCounter } from "@/components/ui/stat-counter";

/** Dark navy band of headline numbers, centred in equal columns. Used on Home and Capabilities. */
export function StatsBand() {
  return (
    <section className="theme-dark bg-bg [&_.font-mono]:text-accent">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-10 px-6 py-14 text-center md:grid-cols-4 md:divide-x md:divide-white/25 [&>div]:md:px-8">
        <StatCounter value={2} suffix="µm" label="DIAMETER ACCURACY" />
        <StatCounter value={0.2} decimals={1} prefix="Ra " label="SURFACE FINISH" />
        <StatCounter value={50} suffix="+" label="MACHINES" />
        <StatCounter value={1989} label="SINCE" />
      </div>
    </section>
  );
}
