
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, BookOpen, CalendarDays } from "lucide-react";
import { sanityClient, urlFor } from "@/lib/sanity";

export const revalidate = 60;

type BlogPost = {
  _id: string;
  title: string;
  slug?: { current: string };
  mainImage?: any;
  publishedAt?: string;
  author?: { name?: string };
  categories?: { title?: string }[];
};

const postsQuery = `
  *[_type == "post" && defined(slug.current)]
  | order(publishedAt desc) {
    _id,
    title,
    "slug": slug,
    mainImage,
    publishedAt,
    "author": author->{name},
    "categories": categories[]->{title}
  }
`;

function formatDate(date?: string) {
  if (!date) return "Latest insight";

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export const metadata = {
  title: "The RD Dental Journal | Dental Insights & Advice",
  description:
    "Explore dental health insights, treatment guides and expert perspectives from RD Dental Care. Discover helpful information for a healthier, more confident smile.",
  alternates: {
    canonical: "https://rddentalcare.com/blogs",
  },
  openGraph: {
    title: "The RD Dental Journal | RD Dental Care",
    description:
      "Thoughtful dental insights, treatment guides and perspectives from RD Dental Care.",
    url: "https://rddentalcare.com/blogs",
    siteName: "RD Dental Care",
    type: "website",
  },
};

export default async function BlogPage() {
  let posts: BlogPost[] = [];

  try {
    posts = await sanityClient.fetch<BlogPost[]>(postsQuery);
    console.log("[RD BLOG] Published posts fetched:", posts.length);
    console.log(
      "[RD BLOG] Post slugs:",
      posts.map((post) => post.slug?.current)
    );
  } catch (error) {
    console.error("[RD BLOG] Sanity fetch failed:", error);
  }

  const featuredPost = posts[0];
  const remainingPosts = posts.slice(1);

  const categories = [
    "All Articles",
    ...Array.from(
      new Set(
        posts.flatMap((post) =>
          post.categories?.map((category) => category.title).filter(Boolean) ?? []
        )
      ),
    ),
  ];

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#102b50]">

{/* PREMIUM JOURNAL HERO */}
<section className="relative isolate overflow-hidden bg-[#071a32] px-6 py-18 text-white md:px-12 md:py-32 lg:px-20 lg:py-36">

  {/* Background atmosphere */}
  <div className="pointer-events-none absolute inset-0 -z-10">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_45%,rgba(179,139,61,0.16),transparent_42%)]" />
    <div className="absolute -right-32 -top-48 h-[650px] w-[650px] rounded-full border border-[#dfbf79]/10" />
    <div className="absolute -right-16 -top-32 h-[520px] w-[520px] rounded-full border border-[#dfbf79]/10" />
    <div className="absolute right-10 top-10 h-[360px] w-[360px] rounded-full border border-[#dfbf79]/[0.08]" />
    <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#dfbf79]/30 to-transparent" />
    <div className="absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:80px_80px]" />
  </div>

  <div className="relative mx-auto max-w-[1280px]">

    {/* Eyebrow */}
    <div className="mb-12 flex items-center gap-4">
      <span className="h-px w-12 bg-[#dfbf79]" />
      <span className="text-[9px] font-semibold uppercase tracking-[0.38em] text-[#dfbf79] md:text-[10px]">
        The RD Dental Care Journal
      </span>
      <span className="hidden h-px w-12 bg-white/20 sm:block" />
      <span className="hidden text-[9px] uppercase tracking-[0.25em] text-white/40 sm:block">
        Knowledge · Perspective · Care
      </span>
    </div>

    {/* Main editorial layout */}
    <div className="grid items-center gap-16 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">

      {/* Main heading */}
      <div className="relative z-10">
        <p className="mb-7 text-[10px] font-medium uppercase tracking-[0.25em] text-white/50">
          A considered approach to dental knowledge
        </p>

        <h1 className="max-w-5xl text-[clamp(3.8rem,8vw,8rem)] font-light leading-[0.94] tracking-[-0.075em] text-[#fbfaf7]">
          A deeper
          <br />
          understanding of
          <br />
          <span className="relative inline-block font-normal italic text-[#dfbf79]">
            your smile.
            <span className="absolute -bottom-3 left-1 h-px w-[65%] bg-gradient-to-r from-[#dfbf79] to-transparent" />
          </span>
        </h1>

        <p className="mt-10 max-w-xl text-sm leading-8 text-[#c2cbd5] md:text-base md:leading-9">
          Explore thoughtful dental insights, treatment perspectives and
          practical guidance from RD Dental Care. Discover knowledge that
          helps you make more informed decisions about your oral health.
        </p>

        {/* <div className="mt-12 flex flex-wrap items-center gap-6">
          <a
            href="#journal-articles"
            className="group inline-flex min-h-[58px] items-center gap-7 bg-[#c5a15c] px-7 py-5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#071a32] transition-all duration-500 hover:bg-[#e5cc91]"
          >
            Explore the journal
            <span className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>

          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
            Carefully curated perspectives
          </span>
        </div> */}
      </div>

     
    </div>

    {/* Bottom editorial strip */}
    {/* <div className="mt-28 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
      <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-white/45">
        RD Dental Care · Editorial
      </span>
      <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#dfbf79]">
        Knowledge that inspires confident care
      </span>
    </div> */}

  </div>
</section>

      {/* INTRO */}
      {/* <section className="relative overflow-hidden px-6 pb-16 pt-24 md:px-12 md:pb-24 md:pt-32 lg:px-20">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border border-[#b38b3d]/10" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-[360px] w-[360px] rounded-full border border-[#b38b3d]/10" />

        <div className="relative mx-auto max-w-[1280px]">
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-9 bg-[#b38b3d]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9b793c]">
              Knowledge & Perspective
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_0.7fr]">
            <h1 className="max-w-4xl text-[clamp(3.5rem,7vw,7rem)] font-light leading-[0.98] tracking-[-0.065em]">
              Explore the{" "}
              <span className=" italic text-[#b38b3d]">
                journal.
              </span>
            </h1>

            <p className="max-w-md pb-2 text-base leading-8 text-[#68798b] md:text-lg">
              Thoughtful perspectives, practical dental knowledge and
              carefully curated insights to bring clarity to your dental
              health journey.
            </p>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-[#102b50]/15 pt-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#68798b]">
              The RD Dental Journal
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#68798b]">
              {posts.length.toString().padStart(2, "0")} Articles
            </span>
          </div>
        </div>
      </section> */}

      {/* ARTICLES */}
      <section className="px-6 pb-24 md:px-12 lg:px-20 mt-10">
        <div className="mx-auto max-w-[1280px]">
          {featuredPost ? (
            <>
              {/* FEATURED ARTICLE */}
              <Link
                href={`/${featuredPost.slug!.current}`}
                className="group grid overflow-hidden border border-[#102b50]/10 bg-white transition-shadow duration-500 hover:shadow-[0_25px_80px_rgba(16,43,80,0.09)] lg:grid-cols-[1.15fr_0.85fr]"
              >
                <div className="relative min-h-[300px] overflow-hidden bg-[#e9e4d9] md:min-h-[480px]">
                  {featuredPost.mainImage ? (
                    <Image
                      src={urlFor(featuredPost.mainImage).width(1400).height(1050).url()}
                      alt={featuredPost.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full min-h-[300px] items-center justify-center bg-[#e9e4d9]">
                      <span className=" text-4xl italic text-[#102b50]/40">
                        RD Dental Care
                      </span>
                    </div>
                  )}

                  <span className="absolute left-6 top-6 bg-[#071a32] px-4 py-3 text-[9px] font-bold uppercase tracking-[0.22em] text-[#dfbf79]">
                    Featured Article
                  </span>
                </div>

                <div className="flex flex-col justify-between p-8 md:p-12 lg:p-16">
                  <div>
                    <div className="mb-7 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9b793c]">
                      <span>
                        {featuredPost.categories?.[0]?.title ?? "Dental Insights"}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-[#b38b3d]" />
                      <span>{formatDate(featuredPost.publishedAt)}</span>
                    </div>

                    <h2 className="max-w-xl text-3xl leading-[1.15] tracking-[-0.035em] text-[#102b50] transition-colors duration-300 group-hover:text-[#a47b31] md:text-5xl">
                      {featuredPost.title}
                    </h2>

                    <p className="mt-6 max-w-lg text-sm leading-8 text-[#718093]">
                      Discover thoughtful perspectives and practical
                      information to help you make informed decisions about
                      your dental health.
                    </p>
                  </div>

                  <div className="mt-12 flex items-center justify-between border-t border-[#102b50]/10 pt-6">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#102b50]">
                      Read the article
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#b38b3d]/40 text-[#9b793c] transition-all duration-300 group-hover:border-[#b38b3d] group-hover:bg-[#b38b3d] group-hover:text-white">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </div>
              </Link>

              {/* CATEGORY LABELS */}
              <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-b border-[#102b50]/15 pb-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b793c]">
                    Discover more
                  </span>
                  <h2 className="mt-2  text-3xl italic text-[#102b50]">
                    Perspectives for better care.
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {categories.map((category, index) => (
                    <span
                      key={`${category}-${index}`}
                      className={`border px-4 py-2 text-[9px] font-bold uppercase tracking-[0.14em] ${
                        index === 0
                          ? "border-[#102b50] bg-[#102b50] text-white"
                          : "border-[#102b50]/15 text-[#68798b]"
                      }`}
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              {/* ARTICLE GRID */}
              {remainingPosts.length > 0 ? (
                <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                  {remainingPosts.map((post, index) => (
                    <Link
                      key={post._id}
                      href={`/${post.slug!.current}`}
                      className="group"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e4d9]">
                        {post.mainImage ? (
                          <Image
                            src={urlFor(post.mainImage).width(900).height(675).url()}
                            alt={post.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <span className=" text-3xl italic text-[#102b50]/40">
                              RD Journal
                            </span>
                          </div>
                        )}

                        <span className="absolute left-4 top-4 bg-[#071a32] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#dfbf79]">
                          Article {String(index + 2).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="mt-6 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.17em] text-[#9b793c]">
                        <span>
                          {post.categories?.[0]?.title ?? "Dental Insights"}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[#b38b3d]" />
                        <span>{formatDate(post.publishedAt)}</span>
                      </div>

                      <h3 className="mt-4  text-2xl leading-snug text-[#102b50] transition-colors duration-300 group-hover:text-[#a47b31]">
                        {post.title}
                      </h3>

                      <div className="mt-6 flex items-center justify-between border-t border-[#102b50]/10 pt-5">
                        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#68798b]">
                          Read article
                        </span>
                        <ArrowUpRight
                          size={17}
                          className="text-[#b38b3d] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center">
                  <p className=" text-2xl italic text-[#102b50]">
                    More perspectives are on their way.
                  </p>
                </div>
              )}
            </>
          ) : (
            <div className="border border-[#102b50]/10 bg-white px-6 py-18 text-center md:py-32">
              <BookOpen
                size={30}
                strokeWidth={1}
                className="mx-auto text-[#b38b3d]"
              />
              <p className="mt-7  text-3xl italic text-[#102b50] md:text-4xl">
                A collection of knowledge is on its way.
              </p>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#8190a0]">
                Our latest dental insights will appear here once published
                in the RD Dental Journal.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-[#071a32] px-6 py-20 text-white md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#dfbf79]">
              Your smile deserves attention
            </span>
            <h2 className="mt-5 max-w-2xl  text-4xl leading-tight md:text-6xl">
              Knowledge is the beginning of{" "}
              <span className="italic text-[#dfbf79]">confident care.</span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-[58px] items-center justify-center gap-5 bg-[#c5a15c] px-7 py-5 text-[9px] font-bold uppercase tracking-[0.19em] text-[#071a32] transition-colors hover:bg-[#e5cc91]"
          >
            Book a consultation
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
