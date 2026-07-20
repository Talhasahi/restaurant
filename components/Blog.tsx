import Link from "next/link";
import SectionHeader from "./SectionHeader";
import BlogCard from "./BlogCard";
import { BLOG_POSTS } from "@/lib/data";

export default function Blog() {
  return (
    <section id="blog">
      <div className="container">
        <SectionHeader label="News & Updates" title={<>Our Latest <span>Blog</span> Posts</>} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((p, i) => (
            <div key={p.slug} data-aos="fade-up" data-aos-delay={i * 80}>
              <BlogCard post={p} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/blog" className="btn-red">
            <i className="fas fa-newspaper" />
            View All Posts
          </Link>
        </div>
      </div>
    </section>
  );
}
