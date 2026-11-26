import Link from "next/link";
import { OrnateFrame } from "@/components/ornaments";

export default function NotFound() {
  return (
    <OrnateFrame variant="rose-open" className="flex min-h-[60vh] w-full items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-4 text-center">
        <h1 className="font-display text-[3rem] leading-none text-zinc-900 dark:text-zinc-100">404</h1>
        <p className="text-zinc-600 dark:text-zinc-400">That page doesn&apos;t exist, or I moved it and forgot to tell anyone.</p>
        <Link
          href="/"
          className="rounded-lg bg-zinc-800 px-4 py-2 text-sm text-zinc-100 transition-colors hover:bg-zinc-700 dark:bg-zinc-200 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Go home
        </Link>
      </div>
    </OrnateFrame>
  );
}
