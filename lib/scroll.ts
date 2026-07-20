// Smooth-scroll to an element id, accounting for the sticky navbar height.
export function scrollToId(hash: string, offset = 78) {
  const id = hash.startsWith("#") ? hash.slice(1) : hash;
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}
