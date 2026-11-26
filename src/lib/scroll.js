// Smoothly scrolls to a section by id. The header offset is handled in CSS
// (see `section[id] { scroll-margin-top }` in index.css).
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}
