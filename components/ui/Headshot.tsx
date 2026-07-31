import { PortraitFrame } from "@/components/ui/PortraitFrame";

type HeadshotProps = {
  src: string | null;
  alt: string;
  className?: string;
  label?: string;
  comingSoon?: string;
};

/** Thin wrapper kept for compatibility; prefer PortraitFrame for new layouts. */
export function Headshot({
  src,
  alt,
  className = "",
  label = "Portrait",
  comingSoon = "Coming soon",
}: HeadshotProps) {
  return (
    <PortraitFrame
      src={src}
      alt={alt}
      initials="AJ"
      label={label}
      comingSoon={comingSoon}
      className={["max-w-[200px]", className].filter(Boolean).join(" ")}
    />
  );
}
