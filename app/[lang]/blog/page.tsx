import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import SearchOverlay from "@/components/SearchOverlay";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import BlogCard from "@/components/BlogCard";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getBlogPosts } from "@/lib/i18n/blog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return { title: dict.blog.listTitle, description: dict.blog.listDescription };
}

export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const posts = getBlogPosts(lang as Locale);

  return (
    <>
      <Topbar dict={dict} />
      <Navbar />
      <SearchOverlay />

      <main>
        <section className="pagehero">
          <div className="container">
            <span className="slbl">{dict.blog.pageLabel}</span>
            <h1 className="pagehero-title">
              {dict.blog.pageTitleLead} <span>{dict.blog.pageTitleHl}</span>
            </h1>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href={`/${lang}`}>{dict.blog.crumbHome}</Link>
              <i className="fas fa-chevron-right" />
              <span>{dict.blog.crumbBlog}</span>
            </nav>
          </div>
        </section>

        <section id="blog">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((p) => (
                <BlogCard key={p.slug} post={p} lang={lang as Locale} dict={dict} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
