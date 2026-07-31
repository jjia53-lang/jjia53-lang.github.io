import Image from "next/image";
import { hasAsset } from "@/lib/content";

type PortraitFrameProps = {
  src: string | null;
  alt: string;
  initials: string;
  label: string;
  comingSoon: string;
  className?: string;
};

export function PortraitFrame({
  src,
  alt,
  initials,
  label,
  comingSoon,
  className = "",
}: PortraitFrameProps) {
  return (
    <div
      className={[
        "relative aspect-[4/5] w-full overflow-hidden border border-border bg-[linear-gradient(160deg,#faf8f3_0%,#ebe7dc_55%,#e4dfd2_100%)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(22,24,26,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,24,26,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />

      {hasAsset(src) ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 80vw, 360px"
          className="object-cover"
          priority={false}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="font-mono text-4xl font-semibold tracking-[0.18em] text-deep-blue/70 sm:text-5xl">
            {initials}
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">
            {label}
          </p>
          <p className="mt-2 text-sm text-foreground-secondary">{comingSoon}</p>
        </div>
      )}
    </div>
  );
}
