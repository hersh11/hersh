import { Footer } from "./footer";
import { OrnateFrame } from "@/components/ornaments";

/**
 * Padded page frame that stretches between the ornament bands and keeps the
 * footer at the bottom of short pages.
 */
export function PageShell({
  children,
  frame,
}: {
  children: React.ReactNode;
  frame?: "lily" | "rose" | "rose-open";
}) {
  const section = (
    <section className="flex w-full flex-col gap-6">{children}</section>
  );

  return (
    <div className="relative flex w-full flex-col items-start p-8">
      {frame ? (
        <OrnateFrame variant={frame} className="mb-12 w-full md:-mx-8 md:px-8">
          {section}
        </OrnateFrame>
      ) : (
        <div className="mb-12 w-full">{section}</div>
      )}
      <Footer />
    </div>
  );
}
