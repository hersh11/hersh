import { Footer } from "./footer";

/**
 * Padded page frame that stretches between the ornament bands and keeps the
 * footer at the bottom of short pages.
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex w-full flex-col items-start p-8">
      <section className="mb-12 flex w-full flex-col gap-6">{children}</section>
      <Footer />
    </div>
  );
}
