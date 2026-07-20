import SectionHeader from "./SectionHeader";
import { BLOG_POSTS } from "@/lib/data";

export default function Blog() {
  return (
    <section id="blog">
      <div className="container">
        <SectionHeader label="News & Updates" title={<>Our Latest <span>Blog</span> Posts</>} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((p, i) => (
            <div key={p.title} data-aos="fade-up" data-aos-delay={i * 80}>
              <div className="blcard">
                <div className="blimg">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={p.title} />
                  <div className="bldatebdg">
                    <span className="bd">{p.day}</span>
                    <span className="bm">{p.month}</span>
                  </div>
                </div>
                <div className="blbody">
                  <div className="bltag">{p.tag}</div>
                  <div className="bltit">
                    <a href="#">{p.title}</a>
                  </div>
                  <div className="blmeta">
                    <span><i className="fas fa-user" />{p.author}</span>
                    <span><i className="fas fa-comment" />{p.comments}</span>
                  </div>
                  <a href="#" className="blmore">
                    Read More <i className="fas fa-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
