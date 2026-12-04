import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/*
 * Smooth (inertial) mouse-wheel scrolling, in the spirit of GSAP's ScrollSmoother.
 *
 * ScrollSmoother moves the page inside a fixed, transformed wrapper. That would break this
 * theme's fixed top bar and sidebar and the sticky "On this page" column, so the same feel
 * is done here with Lenis instead: wheel input is turned into a target position and the real
 * window scroll position eases toward it every frame. The page keeps its normal layout.
 *
 * What stays native on purpose: the scrollbar, keyboard (Space, Page Up/Down, arrows),
 * find-in-page, touch scrolling, in-page anchor links, and any scrollable area inside the
 * page (sidebar, wide tables, code blocks, the search results list).
 *
 * Try it:   ?smooth=off     in the address bar turns it off for that page load
 * Tune it:  in `npm run docs:dev`, window.hzLenis.options.lerp = 0.05 in the console
 */
export const SMOOTH_SCROLL = {
  // 0..1, how much of the remaining distance is covered each frame.
  // Lower = longer, floatier glide (0.05 ~ heavy, 0.1 = Lenis default, 0.15 = snappy).
  lerp: 0.08,
  // Wheel distance multiplier (1 = the browser's own step size).
  wheelMultiplier: 1,
}

// Overlays whose own scrolling (or scroll lock) must be left to the browser.
const NATIVE_ONLY = '.VPLocalSearchBox, .VPNavScreen, .VPBackdrop'

export function setupSmoothScroll() {
  if (typeof window === 'undefined') return null
  if (new URLSearchParams(location.search).get('smooth') === 'off') return null
  // visitors who ask their system for less motion get plain native scrolling
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (reduced.matches) return null

  // a hot reload or a second call must not leave two instances fighting
  window.hzLenis?.destroy()

  const lenis = new Lenis({
    lerp: SMOOTH_SCROLL.lerp,
    wheelMultiplier: SMOOTH_SCROLL.wheelMultiplier,
    smoothWheel: true,
    syncTouch: false, // phones and tablets keep their own momentum scrolling
    allowNestedScroll: true, // sidebar, tables, code blocks scroll natively
    stopInertiaOnNavigate: true,
    autoRaf: true,
    prevent: (node) => !!node.matches && node.matches(NATIVE_ONLY),
  })

  // A page change or an in-page anchor scrolls the window by itself. If a wheel glide is
  // still running at that moment it would drag the page back, so end it first.
  const stopGlide = () => lenis.reset()
  window.addEventListener(
    'click',
    (e) => {
      const link = e.target && e.target.closest ? e.target.closest('a[href]') : null
      if (link && link.origin === location.origin) stopGlide()
    },
    true
  )
  window.addEventListener('popstate', stopGlide)
  // turning "reduce motion" on while the page is open switches the effect off
  reduced.addEventListener('change', (e) => {
    if (e.matches) lenis.destroy()
  })

  if (import.meta.env.DEV) window.hzLenis = lenis
  return lenis
}
