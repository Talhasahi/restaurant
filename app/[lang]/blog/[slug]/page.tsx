import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import SearchOverlay from "@/components/SearchOverlay";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import BlogCard from "@/components/BlogCard";
import { locales, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getBlogPosts, getPostBySlug } from "@/lib/i18n/blog";

// Pre-render every post in every locale at build time.
export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getBlogPosts(lang).map((p) => ({ lang, slug: p.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const post = getPostBySlug(lang, slug);
  if (!post) return { title: `${dict.blog.notFound} - Cafe Delites` };
  return { title: `${post.title} - Cafe Delites`, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const post = getPostBySlug(lang, slug);
  if (!post) notFound();

  const related = getBlogPosts(lang as Locale).filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Topbar dict={dict} />
      <Navbar />
      <SearchOverlay />

      <main>
        <section className="pagehero posthero" style={{ backgroundImage: `url(${post.img})` }}>
          <div className="posthero-overlay" />
          <div className="container" style={{ position: "relative", zIndex: 2 }}>
            <div className="bltag posthero-tag">{post.tag}</div>
            <h1 className="pagehero-title posthero-title">{post.title}</h1>
            <div className="postmeta">
              <span><i className="fas fa-user" />{post.author}</span>
              <span><i className="fas fa-calendar" />{post.day} {post.month}</span>
              <span><i className="fas fa-clock" />{post.readTime}</span>
              <span><i className="fas fa-comment" />{post.comments}</span>
            </div>
          </div>
        </section>

        <section className="postwrap">
          <div className="container">
            <article className="postbody">
              {post.content.map((section, i) => (
                <div key={i}>
                  {section.heading && <h2 className="posth2">{section.heading}</h2>}
                  {section.paragraphs.map((text, j) => (
                    <p key={j}>{text}</p>
                  ))}
                </div>
              ))}

              <Link href={`/${lang}/blog`} className="postback">
                <i className="fas fa-arrow-left" /> {dict.blog.backToAll}
              </Link>
            </article>
          </div>
        </section>

        {related.length > 0 && (
          <section id="blog">
            <div className="container">
              <div className="text-center mb-12">
                <span className="slbl">{dict.blog.relatedLabel}</span>
                <h2 className="stitle">
                  {dict.blog.relatedTitleLead} <span>{dict.blog.relatedTitleHl}</span>
                </h2>
                <div className="sline" />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} lang={lang as Locale} dict={dict} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
