import Image from "next/image";

type Logo = { src: string; alt: string };

/** Full-colour logo tiles sliding sideways; two rows run in opposite directions. Pauses on hover. */
export function LogoRows({ logos, single = false }: { logos: Logo[]; single?: boolean }) {
  const half = Math.ceil(logos.length / 2);
  const rows = single ? [{ items: logos, reverse: false, seconds: 60 }] : [
    { items: logos.slice(0, half), reverse: false, seconds: 40 },
    { items: logos.slice(half), reverse: true, seconds: 46 },
  ];

  return (
    <div className="flex flex-col gap-4">
      {rows.map((row, r) => (
        <div
          key={r}
          className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_7%,#000_93%,transparent)]"
        >
          <div
            className={`flex w-max gap-4 py-1.5 group-hover:[animation-play-state:paused] ${row.reverse ? "marquee-rev" : "animate-marquee"}`}
            style={{ animationDuration: `${row.seconds}s` }}
          >
            {[...row.items, ...row.items].map((l, i) => (
              <figure
                key={`${l.src}-${i}`}
                aria-hidden={i >= row.items.length}
                className="flex h-[92px] w-[190px] flex-none items-center justify-center rounded-2xl border border-line bg-white px-6 py-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(0,0,0,0.25)]"
              >
                <Image src={l.src} alt={i >= row.items.length ? "" : l.alt} width={140} height={48} loading="eager" className="max-h-12 w-auto object-contain" />
              </figure>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
