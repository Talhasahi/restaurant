import Link from "next/link";
import type { BlogPost } from "@/lib/data";

// Blog preview card shared by the homepage section and the /blog listing page.
export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <div className="blcard">
      <div className="blimg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.img} alt={post.title} />
        <div className="bldatebdg">
          <span className="bd">{post.day}</span>
          <span className="bm">{post.month}</span>
        </div>
      </div>
      <div className="blbody">
        <div className="bltag">{post.tag}</div>
        <div className="bltit">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </div>
        <p className="blexcerpt">{post.excerpt}</p>
        <div className="blmeta">
          <span><i className="fas fa-user" />{post.author}</span>
          <span><i className="fas fa-clock" />{post.readTime}</span>
        </div>
        <Link href={`/blog/${post.slug}`} className="blmore">
          Read More <i className="fas fa-arrow-right" />
        </Link>
      </div>
    </div>
  );
}
