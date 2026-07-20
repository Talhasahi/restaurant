import "server-only";
import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

// Load only the requested locale's dictionary on the server (code-split), so an
// `/en` request never pulls the Hungarian strings into its module graph and
// vice-versa. Only the active locale is ever sent to the client.
const dictionaries = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  hu: () => import("./dictionaries/hu").then((m) => m.default),
} satisfies Record<Locale, () => Promise<Dictionary>>;

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();

export type { Dictionary };
