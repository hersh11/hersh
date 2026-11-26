import { cn } from "@/lib/utils";

export function RoseBand({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "ornament-rose-band pointer-events-none h-20 w-full shrink-0 bg-current text-zinc-900 md:h-32 dark:text-zinc-200",
        position === "bottom" && "ornament-rose-band-bottom",
      )}
    />
  );
}

type OrnateFrameProps = {
  variant?: "lily" | "rose" | "rose-open";
  children: React.ReactNode;
  className?: string;
};

export function OrnateFrame({ variant = "lily", children, className }: OrnateFrameProps) {
  const rose = variant !== "lily";
  const corner = cn(
    "pointer-events-none absolute bg-current text-zinc-600 dark:text-zinc-500",
    rose ? "size-24 md:size-36" : "size-24 md:size-36 text-zinc-700 dark:text-zinc-300",
    variant === "lily" && "ornament-lily",
    variant === "rose" && "ornament-rose-corner",
    variant === "rose-open" && "ornament-rose-corner-open",
  );

  // Negative side margins push the corners out into the page gutter, so the
  // framed content keeps its full width; the vertical padding clears the
  // flower heads so they never sit under a heading.
  return (
    <div className={cn("relative -mx-6 px-6 md:-mx-12 md:px-12", "py-16 md:py-20", className)}>
      <div aria-hidden className={cn(corner, "top-0 left-0")} />
      <div aria-hidden className={cn(corner, "top-0 right-0 -scale-x-100")} />
      <div aria-hidden className={cn(corner, "bottom-0 left-0 -scale-y-100")} />
      <div aria-hidden className={cn(corner, "right-0 bottom-0 -scale-x-100 -scale-y-100")} />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

export const LilyFrame = (props: Omit<OrnateFrameProps, "variant">) => (
  <OrnateFrame variant="lily" {...props} />
);

export function RoseDivider() {
  return <div aria-hidden className="ornament-divider pointer-events-none my-2 h-16 w-full bg-current text-zinc-700 md:h-24 dark:text-zinc-400" />;
}
