import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Poppins, Playfair_Display, Dancing_Script } from "next/font/google";
import "../globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { locales, isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

// Prerender both locales as static routes at build time.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    authors: [{ name: "Cafe Delites" }],
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${poppins.variable} ${playfair.variable} ${dancing.variable}`}
    >
      <body>
        <StoreProvider lang={lang} dict={dict}>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
