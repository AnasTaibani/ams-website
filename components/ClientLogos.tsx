import { clients } from "@/lib/site";
import { Stagger, StaggerItem } from "@/components/motion";

/** Uniform tiles: every logo sits in the same box at its own proportions (object-contain, never recoloured). */
export default function ClientLogos({ className = "" }: { className?: string }) {
  return (
    <Stagger as="ul" gap={0.04} className={`grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5 ${className}`}>
      {clients.map((c) => (
        <StaggerItem as="li" key={c.src} className="group">
          <div className="flex aspect-[5/3] items-center justify-center rounded-2xl bg-white p-5 ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1.5 group-hover:shadow-2xl group-hover:shadow-violet/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/clients/${c.src}.webp`} alt="" width={c.w} height={c.h} loading="lazy" className="max-h-full max-w-[85%] object-contain" />
          </div>
          <p className="mt-2 text-center text-xs text-mute">{c.name}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
