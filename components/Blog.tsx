import Link from "next/link";
import SectionHeader from "./SectionHeader";
import BlogCard from "./BlogCard";
import type { BlogPost } from "@/lib/data";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries/en";

export default function Blog({
  dict,
  posts,
  lang,
}: {
  dict: Dictionary;
  posts: BlogPost[];
  lang: Locale;
}) {
  const t = dict.blog;
  return (
    <section id="blog">
      <div className="container">
        <SectionHeader
          label={t.homeLabel}
          title={<>{t.homeTitleLead} <span>{t.homeTitleHl}</span> {t.homeTitleTail}</>}
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <div key={p.slug} data-aos="fade-up" data-aos-delay={i * 80}>
              <BlogCard post={p} lang={lang} dict={dict} />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href={`/${lang}/blog`} className="btn-red">
            <i className="fas fa-newspaper" />
            {t.viewAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
