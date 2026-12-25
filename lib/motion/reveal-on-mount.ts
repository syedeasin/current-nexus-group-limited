import { getLenis } from "@/lib/motion/lenis-instance";

/**
 * Ref for the "thank you" panel that replaces a submitted form. The panel is
 * much shorter than the form, so the page collapses under the visitor and the
 * panel ends up above the screen. Brings it back to the middle of the screen
 * and focuses it (the submit button that had focus is gone). Needs
 * `tabIndex={-1}` on the element. Module-level, so React runs it once per mount.
 */
export function revealOnMount(element: HTMLElement | null) {
  if (!element) return;
  // After layout has settled on the shorter page.
  requestAnimationFrame(() => {
    if (!element.isConnected) return;
    element.focus({ preventScroll: true });

    const lenis = getLenis();
    if (!lenis) {
      element.scrollIntoView({ behavior: "auto", block: "center" });
      return;
    }
    const { top, height } = element.getBoundingClientRect();
    lenis.resize(); // the page just became shorter
    lenis.scrollTo(Math.max(0, window.scrollY + top - (window.innerHeight - height) / 2));
  });
}
