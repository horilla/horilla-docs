<script setup lang="ts">
import type { DefaultTheme } from 'vitepress/theme'
import { computed, ref, watch, onMounted } from 'vue'
import { useAside } from 'vitepress/dist/client/theme-default/composables/aside'
import { useData } from 'vitepress/dist/client/theme-default/composables/data'
// import Badge from 'vitepress/dist/client/theme-default/components/Badge.vue'  // Import Badge


const { page } = useData()

// the card names the product the reader is looking at: CRM pages promote Horilla CRM,
// every other page promotes Horilla HRMS
const isCrm = computed(() => (page.value.relativePath || '').startsWith('crm/'))
const promo = computed(() =>
  isCrm.value
    ? { name: 'Horilla CRM', link: 'https://www.horilla.com/crm/' }
    : { name: 'Horilla HRMS', link: 'https://horilla.com' }
)
const props = defineProps<{
  carbonAds: DefaultTheme.CarbonAdsOptions
}>()

const carbonOptions = props.carbonAds

const { isAsideEnabled } = useAside()
const container = ref()

let isInitialized = false

function init() {
  if (!isInitialized) {
    isInitialized = true
  }
}

watch(() => page.value.relativePath, () => {
  if (isInitialized && isAsideEnabled.value) {
    ; (window as any)._carbonads?.refresh()
  }
})

// no need to account for option changes during dev, we can just
// refresh the page
if (carbonOptions) {
  onMounted(() => {
    // if the page is loaded when aside is active, load carbon directly.
    // otherwise, only load it if the page resizes to wide enough. this avoids
    // loading carbon at all on mobile where it's never shown
    if (isAsideEnabled.value) {
      init()
    } else {
      watch(isAsideEnabled, (wide) => wide && init())
    }
  })
}
</script>

<template>
  <div class="VPCarbonAds">
    <a class="hz-promo" :href="promo.link" target="_blank" rel="noopener">
      <span class="hz-promo-tile"><img src="/logo-icon.png" alt="" width="22" height="22" data-no-statview="no"></span>
      <span class="hz-promo-text">
        <strong>{{ promo.name }}</strong>
        <small>Free &amp; open source</small>
      </span>
      <span class="hz-promo-arrow" aria-hidden="true"></span>
    </a>
  </div>
</template>

<style scoped>
.VPCarbonAds {
  margin-top: 28px;
}

.hz-promo {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--hz-card, var(--vp-c-bg-soft));
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.3s ease, transform 0.2s ease;
}

/* the sweep of light */
.hz-promo::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, transparent 30%, var(--hz-sheen, rgba(229, 79, 56, 0.2)) 50%, transparent 70%);
  transform: translateX(-120%);
  pointer-events: none;
}

.hz-promo:hover,
.hz-promo:focus-visible {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  box-shadow: 0 0 0 3px var(--vp-c-brand-soft), 0 6px 26px -6px var(--hz-glow, rgba(229, 79, 56, 0.34));
  transform: translateY(-1px);
  outline: none;
}

.hz-promo:hover::after,
.hz-promo:focus-visible::after {
  transform: translateX(120%);
  transition: transform 0.8s ease;
}

.hz-promo-tile {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 11px;
  background: var(--hz-tile, var(--vp-c-brand-soft));
}

.hz-promo-tile img {
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 0;
  box-shadow: none;
}

.hz-promo-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  line-height: 1.25;
}

.hz-promo-text strong {
  font-size: 14.5px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.hz-promo-text small {
  margin-top: 3px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  white-space: nowrap;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
}

.hz-promo-arrow {
  margin-left: auto;
  flex: none;
  width: 14px;
  height: 14px;
  background: var(--vp-c-text-3);
  -webkit-mask: var(--hz-arrow) center / contain no-repeat;
  mask: var(--hz-arrow) center / contain no-repeat;
}

.hz-promo-arrow {
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.hz-promo:hover .hz-promo-arrow,
.hz-promo:focus-visible .hz-promo-arrow {
  background: var(--vp-c-brand-1);
  transform: translate(2px, -2px);
}

@media (prefers-reduced-motion: reduce) {
  .hz-promo,
  .hz-promo::after,
  .hz-promo-arrow {
    transition: none !important;
  }
}
</style>
