import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import './docs-theme.css'
import './hz-design.css'
import './script.js'
import { setupSmoothScroll } from './smooth-scroll.js'


// import VPCarbonAds from './components/VPCarbonAds.vue'


export default {
  ...DefaultTheme,
  Layout,
  enhanceApp({ app, router }) {
    // app.component('VPCarbonAds', VPCarbonAds)

    // The page has "scroll-behavior: smooth" so that links inside a page glide. The same
    // setting also made every page change slide back up to the top (or down to a restored
    // position) after the new page was already on screen. Make that one jump instant.
    if (typeof window !== 'undefined') {
      const previous = router.onAfterPageLoad
      router.onAfterPageLoad = async (href) => {
        const root = document.documentElement
        root.style.scrollBehavior = 'auto'
        setTimeout(() => {
          root.style.scrollBehavior = ''
        }, 250)
        return previous ? previous(href) : undefined
      }

      // inertial wheel scrolling (see smooth-scroll.js)
      setupSmoothScroll()
    }
  },

}
