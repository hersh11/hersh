import type { Metadata } from "next";
import { Uncial_Antiqua } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/components/theme-provider";
import { CommandPaletteProvider } from "@/components/command-palette";
import { Nav } from "@/components/nav";
import { MobileNav } from "@/components/mobile-nav";
import { RoseBand } from "@/components/ornaments";
import { getAllPosts } from "@/lib/posts";
import { site } from "@/lib/site";

const uncialAntiqua = Uncial_Antiqua({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-uncial-antiqua",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.handle, template: `${site.handle} // %s` },
  description: site.bio,
  openGraph: {
    title: site.name,
    description: site.bio,
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Post titles are read at build time so the palette can search them.
  const posts = getAllPosts().map(({ slug, title }) => ({ slug, title }));

  return (
    <html lang="en" className={uncialAntiqua.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <CommandPaletteProvider posts={posts}>
            <main className="relative flex min-h-screen flex-col items-center overflow-x-hidden bg-zinc-100 dark:bg-black">
              <RoseBand position="top" />
              <Nav />
              <MobileNav />
              {/* Same proportions as asrvd.me: a narrow centred column. */}
              <div className="flex w-full flex-1 md:w-2/3 lg:w-[60%]">{children}</div>
              <RoseBand position="bottom" />
            </main>

            <Toaster
              toastOptions={{ style: { background: "#18181b", color: "#e4e4e7", border: "1px solid #27272a" } }}
            />
          </CommandPaletteProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
