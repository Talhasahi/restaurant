"use client";

import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/context/StoreContext";
import { locales, LOCALE_COOKIE } from "@/lib/i18n/config";

// EN / HU toggle. Persists the choice in the same cookie the proxy reads, then
// navigates to the current path under the other locale prefix.
export default function LanguageSwitcher() {
  const { lang, dict } = useStore();
  const pathname = usePathname();
  const router = useRouter();

  const switchTo = (target: string) => {
    if (target === lang) return;
    document.cookie = `${LOCALE_COOKIE}=${target};path=/;max-age=31536000;samesite=lax`;
    const rest = pathname.slice(lang.length + 1); // strip the leading "/xx"
    router.push(`/${target}${rest}`);
  };

  return (
    <div className="langsw" title={dict.nav.language}>
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          className={l === lang ? "active" : ""}
          onClick={() => switchTo(l)}
          aria-label={dict.nav.langNames[l]}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
