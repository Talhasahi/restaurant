import type { Metadata } from "next";
import Link from "next/link";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import SearchOverlay from "@/components/SearchOverlay";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import BlogCard from "@/components/BlogCard";
import { BLOG_POSTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog - Sarab Fast Food & Restaurant",
  description: "Stories, recipes, and food-science reads from the Sarab kitchen.",
};

export default function BlogPage() {
  return (
    <>
      <Topbar />
      <Navbar />
      <SearchOverlay />

      <main>
        {/* Page banner */}
        <section className="pagehero">
          <div className="container">
            <span className="slbl">News &amp; Updates</span>
            <h1 className="pagehero-title">
              Our <span>Blog</span>
            </h1>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <i className="fas fa-chevron-right" />
              <span>Blog</span>
            </nav>
          </div>
        </section>

        {/* Post grid */}
        <section id="blog">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {BLOG_POSTS.map((p) => (
                <BlogCard key={p.slug} post={p} />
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
