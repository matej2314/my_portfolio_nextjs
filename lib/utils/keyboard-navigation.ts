/**
 * Scrolls to a page section and moves keyboard / screen reader focus to it (WCAG 2.4.3).
 * The target must accept focus — use tabIndex={-1} on the corresponding <section>.
 */
export const scrollToSection = (sectionId: string) => {
  const el = document.getElementById(sectionId);
  if (!el) return;

  // Lenis owns the home scroller and cancels native smooth scrollIntoView.
  el.scrollIntoView({ behavior: "instant", block: "start" });
  queueMicrotask(() => {
    el.focus({ preventScroll: true });
  });
};
