import Link from "next/link";
import type { BlogPost } from "@/lib/data";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

// Blog preview card shared by the homepage section and the /blog listing page.
export default function BlogCard({
  post,
  lang,
  dict,
}: {
  post: BlogPost;
  lang: Locale;
  dict: Dictionary;
}) {
  const href = `/${lang}/blog/${post.slug}`;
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
          <Link href={href}>{post.title}</Link>
        </div>
        <p className="blexcerpt">{post.excerpt}</p>
        <div className="blmeta">
          <span><i className="fas fa-user" />{post.author}</span>
          <span><i className="fas fa-clock" />{post.readTime}</span>
        </div>
        <Link href={href} className="blmore">
          {dict.blog.readMore} <i className="fas fa-arrow-right" />
        </Link>
      </div>
    </div>
  );
}
