import Image from "next/image";
import { FiArrowUpRight, FiFileText } from "react-icons/fi";
import { PageShell } from "@/components/page-shell";
import { Section, CardGrid } from "@/components/section";
import { PostCard } from "@/components/post-card";
import { Projects } from "@/components/projects";
import { LilyFrame, OrnateFrame, RoseDivider } from "@/components/ornaments";
import { getBlogPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export default async function HomePage() {
  const recent = (await getBlogPosts()).slice(0, 3);

  return (
    <PageShell>
      <section className="mb-20 flex w-full flex-col-reverse items-start justify-between gap-4 md:flex-row md:gap-8 lg:gap-14">
        <div className="leading-none">
          <h1 className="m-0 font-display text-[2.5rem] text-zinc-900 dark:text-zinc-200">
            {site.name}
          </h1>
          <p className="m-0 mb-4 text-zinc-800 dark:text-zinc-300">{site.role}</p>
          <p className="m-0 text-sm text-zinc-700 dark:text-zinc-400">{site.bio}</p>

          {site.resume && (
            <a
              href={site.resume}
              target="_blank"
              rel="noreferrer"
              className="group mt-6 flex w-fit items-center gap-2 rounded-lg bg-zinc-800 px-4 py-2 text-sm text-zinc-100 no-underline shadow transition duration-300 hover:shadow-xl dark:bg-zinc-200 dark:text-zinc-900"
            >
              <FiFileText aria-hidden />
              Resume
              <FiArrowUpRight
                className="duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          )}
        </div>

        <div className="relative h-32 w-32 shrink-0">
          <Image
            src={site.avatar}
            alt=""
            width={128}
            height={128}
            preload
            className="m-0 h-32 w-32 rounded-full shadow-xl grayscale"
          />
          <Image
            src="/ornaments/rose-corsage.png"
            alt=""
            aria-hidden="true"
            width={317}
            height={360}
            unoptimized
            className="pointer-events-none absolute -right-4 -bottom-1 h-auto w-16 select-none md:-right-5 md:-bottom-4 md:w-20 drop-shadow-lg"
          />
        </div>
      </section>

      <RoseDivider />

      {/* With no published posts the section is left out entirely rather than
          showing visitors an empty heading. Drafts still count in `next dev`. */}
      {recent.length > 0 && (
        <OrnateFrame variant="rose">
          <Section title="Recent posts" id="blogs" moreHref="/blog" moreLabel="All posts">
            <CardGrid>
              {recent.map((post) => (
                <PostCard key={post.href} post={post} />
              ))}
            </CardGrid>
          </Section>
        </OrnateFrame>
      )}

      <LilyFrame>
        <Section
          title="Things I've made"
          id="projects"
          moreHref={`https://github.com/${site.github}?tab=repositories`}
          moreLabel="More on GitHub"
          external
          last
        >
          <Projects />
        </Section>
      </LilyFrame>
    </PageShell>
  );
}
