import { notFound } from "next/navigation";
import AosInit from "@/components/AosInit";
import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import SearchOverlay from "@/components/SearchOverlay";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Category from "@/components/Category";
import About from "@/components/About";
import Menu from "@/components/Menu";
import MenuModal from "@/components/MenuModal";
import Special from "@/components/Special";
import Gallery from "@/components/Gallery";
import GalleryModal from "@/components/GalleryModal";
import History from "@/components/History";
import Chefs from "@/components/Chefs";
import Hours from "@/components/Hours";
import Testimonials from "@/components/Testimonials";
import Reservation from "@/components/Reservation";
import Blog from "@/components/Blog";
import Newsletter from "@/components/Newsletter";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import VideoModal from "@/components/VideoModal";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { getBlogPosts } from "@/lib/i18n/blog";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const posts = getBlogPosts(lang);

  return (
    <>
      <AosInit />
      <Topbar dict={dict} />
      <Navbar />
      <SearchOverlay />

      <main>
        <Hero />
        <Marquee items={dict.marquee} />
        <Category />
        <About />
        <Menu />
        <Special />
        <Gallery />
        <History dict={dict} />
        <Chefs dict={dict} />
        <Hours />
        <Testimonials />
        <Reservation />
        <Blog dict={dict} posts={posts} lang={lang} />
        <Newsletter />
        <Contact />
      </main>

      <Footer />

      {/* Global overlays / modals */}
      <MenuModal />
      <GalleryModal />
      <VideoModal />
      <BackToTop />
    </>
  );
}
