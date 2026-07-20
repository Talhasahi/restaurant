import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import SearchOverlay from "@/components/SearchOverlay";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import BlogCard from "@/components/BlogCard";
import { BLOG_POSTS, getPostBySlug } from "@/lib/data";

// Pre-render a static page for each known post at build time.
export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found - Cafe Delites" };
  return {
    title: `${post.title} - Cafe Delites Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <Topbar />
      <Navbar />
      <SearchOverlay />

      <main>
        {/* Article banner */}
        <section
          className="pagehero posthero"
          style={{ backgroundImage: `url(${post.img})` }}
        >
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

        {/* Article body */}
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

              <Link href="/blog" className="postback">
                <i className="fas fa-arrow-left" /> Back to all posts
              </Link>
            </article>
          </div>
        </section>

        {/* Related posts */}
        {related.length > 0 && (
          <section id="blog">
            <div className="container">
              <div className="text-center mb-12">
                <span className="slbl">Keep Reading</span>
                <h2 className="stitle">
                  Related <span>Posts</span>
                </h2>
                <div className="sline" />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} />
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
