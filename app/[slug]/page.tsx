
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, CalendarDays } from "lucide-react";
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
  body?: any[];
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

const articleQuery = `
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug,
    mainImage,
    publishedAt,
    "author": author->{name},
    "categories": categories[]->{title},
    body
  }
`;

const relatedPostsQuery = `
  *[_type == "post" && defined(slug.current) && slug.current != $slug]
  | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug,
    mainImage,
    publishedAt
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

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = await sanityClient.fetch<BlogPost | null>(
    articleQuery,
    { slug },
  );

  if (!post) {
    return {
      title: "Article Not Found | RD Dental Care",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `https://rddentalcare.com/${post.slug?.current ?? slug}`;
  const imageUrl = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined;

  return {
    title: `${post.title} | RD Dental Care`,
    description: `Explore ${post.title} in the RD Dental Journal. Read dental insights and helpful information from RD Dental Care.`,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: `Explore ${post.title} in the RD Dental Journal.`,
      url: canonicalUrl,
      siteName: "RD Dental Care",
      type: "article",
      publishedTime: post.publishedAt,
      images: imageUrl ? [{ url: imageUrl }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: `Explore ${post.title} in the RD Dental Journal.`,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}

const portableTextComponents = {
  block: {
    normal: ({ children }: any) => (
      <p className="mb-7 text-[15px] leading-[2] text-[#5f7083] md:text-base">
        {children}
      </p>
    ),
    h2: ({ children }: any) => (
      <h2 className="mb-6 mt-14  text-3xl leading-tight tracking-[-0.03em] text-[#102b50] md:text-4xl">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="mb-4 mt-10  text-2xl text-[#102b50] md:text-3xl">
        {children}
      </h3>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="my-10 border-l-2 border-[#b38b3d] bg-[#f8f7f3] px-7 py-7  text-xl italic leading-relaxed text-[#102b50] md:px-10 md:text-2xl">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="mb-8 ml-6 list-disc space-y-3 text-[15px] leading-8 text-[#5f7083] marker:text-[#b38b3d]">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="mb-8 ml-6 list-decimal space-y-3 text-[15px] leading-8 text-[#5f7083] marker:font-semibold marker:text-[#b38b3d]">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }: any) => (
      <strong className="font-bold text-[#102b50]">{children}</strong>
    ),
    em: ({ children }: any) => (
      <em className=" text-[#102b50]">{children}</em>
    ),
    link: ({ children, value }: any) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noopener noreferrer" : undefined}
        className="text-[#a47b31] underline decoration-[#b38b3d]/40 underline-offset-4 transition-colors hover:text-[#102b50]"
      >
        {children}
      </a>
    ),
  },
};

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;

  const post = await sanityClient.fetch<BlogPost | null>(
    articleQuery,
    { slug },
  );

  if (!post) {
    notFound();
  }

  const relatedPosts = await sanityClient.fetch<BlogPost[]>(
    relatedPostsQuery,
    { slug },
  );

  const category = post.categories?.[0]?.title ?? "Dental Insights";
  const author = post.author?.name ?? "RD Dental Care";

  return (
    <main className="min-h-screen bg-[#f8f7f3] text-[#102b50]">
      {/* ARTICLE HEADER */}
      <section className="px-6 pb-14 pt-16 md:px-12 md:pb-20 md:pt-24 lg:px-20">
        <div className="mx-auto max-w-[1280px]">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#68798b] transition-colors hover:text-[#a47b31]"
          >
            <ArrowLeft size={15} />
            Back to the journal
          </Link>

          <div className="mt-14 flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9b793c]">
            <span>{category}</span>
            <span className="h-1 w-1 rounded-full bg-[#b38b3d]" />
            <span className="inline-flex items-center gap-2 text-[#68798b]">
              <CalendarDays size={13} />
              {formatDate(post.publishedAt)}
            </span>
          </div>

          <h1 className="mt-7 max-w-5xl  text-[clamp(2.8rem,6vw,5.8rem)] leading-[1.08] tracking-[-0.045em] text-[#102b50]">
            {post.title}
          </h1>

          <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-[#102b50]/15 pt-6">
            <div>
              <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[#9b793c]">
                Written by
              </span>
              <span className="mt-2 block text-sm font-medium text-[#102b50]">
                {author}
              </span>
            </div>

            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#68798b]">
              The RD Dental Journal
            </span>
          </div>
        </div>
      </section>

      {/* FEATURE IMAGE */}
      {post.mainImage && (
        <section className="px-6 md:px-12 lg:px-20">
          <div className="relative mx-auto aspect-[16/9] max-h-[680px] max-w-[1440px] overflow-hidden bg-[#e9e4d9]">
            <Image
              src={urlFor(post.mainImage).width(1800).height(1050).url()}
              alt={post.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </section>
      )}

      {/* ARTICLE BODY */}
      <section className="px-6 py-16 md:px-12 md:py-18 lg:px-20">
        <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-24">
          <article className="min-w-0">
            {post.body?.length ? (
              <PortableText
                value={post.body}
                components={portableTextComponents}
              />
            ) : (
              <p className="text-sm leading-8 text-[#68798b]">
                The article content will be available soon.
              </p>
            )}

            <div className="mt-16 border-t border-[#102b50]/15 pt-8">
              <p className=" text-2xl italic text-[#102b50]">
                Your smile is worth understanding.
              </p>
              <p className="mt-3 text-sm leading-7 text-[#718093]">
                For advice about your individual dental needs, speak with a
                dental professional.
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex min-h-[54px] items-center gap-4 bg-[#c5a15c] px-7 py-4 text-[9px] font-bold uppercase tracking-[0.18em] text-[#071a32] transition-colors hover:bg-[#e5cc91]"
              >
                Book a consultation
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>

          {/* SIDEBAR */}
          <aside className="h-fit border-t border-[#102b50]/15 pt-8 lg:sticky lg:top-28 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#9b793c]">
              About this journal
            </span>

            <h2 className="mt-5  text-3xl leading-tight text-[#102b50]">
              Knowledge for a healthier smile.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#718093]">
              The RD Dental Journal brings together helpful dental
              information and perspectives to support more informed
              conversations about oral health.
            </p>

            <Link
              href="/blogs"
              className="mt-8 inline-flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.18em] text-[#a47b31] transition-colors hover:text-[#102b50]"
            >
              Explore all articles
              <ArrowUpRight size={15} />
            </Link>
          </aside>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-[#102b50]/10 bg-white px-6 py-20 md:px-12 md:py-18 lg:px-20">
          <div className="mx-auto max-w-[1440px]">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b793c]">
                  Continue exploring
                </span>
                <h2 className="mt-4  text-4xl text-[#102b50] md:text-5xl">
                  More perspectives.
                </h2>
              </div>

              <Link
                href="/blogs"
                className="inline-flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.18em] text-[#a47b31] hover:text-[#102b50]"
              >
                View all articles
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost._id}
                  href={`/${relatedPost.slug?.current}`}
                  className="group"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e4d9]">
                    {relatedPost.mainImage && (
                      <Image
                        src={urlFor(relatedPost.mainImage).width(900).height(675).url()}
                        alt={relatedPost.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>

                  <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#9b793c]">
                    {formatDate(relatedPost.publishedAt)}
                  </p>

                  <h3 className="mt-3  text-2xl leading-snug text-[#102b50] transition-colors group-hover:text-[#a47b31]">
                    {relatedPost.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="bg-[#071a32] px-6 py-20 text-white md:px-12 md:py-18 lg:px-20">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#dfbf79]">
              RD Dental Care
            </span>
            <h2 className="mt-5 max-w-2xl  text-4xl leading-tight md:text-5xl">
              Make your next step towards{" "}
              <span className="italic text-[#dfbf79]">better dental care.</span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-[56px] items-center gap-4 bg-[#c5a15c] px-7 py-5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#071a32] transition-colors hover:bg-[#e5cc91]"
          >
            Contact RD Dental Care
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
