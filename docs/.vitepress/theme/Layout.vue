<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { computed, nextTick, onBeforeUnmount, onMounted, watch } from 'vue'

const { Layout } = DefaultTheme
const { page } = useData()

const DEMO_URL = 'https://demo.horilla.com'
const VERSION = '2.4.0'

// Which product and version a page belongs to (top-bar pill and sidebar strip).
// HR v2 is the 2.4.0 product release. The CRM docs are the 1.0 set, and no CRM
// product release number is written anywhere in them, so the pill shows that set.
const SECTIONS = [
  {
    prefix: 'hr/functional/v2/',
    product: 'Horilla',
    version: VERSION,
    issues: 'https://github.com/horilla-opensource/horilla/issues',
  },
  {
    prefix: 'crm/',
    product: 'Horilla CRM',
    version: '1.0',
    issues: 'https://github.com/horilla/horilla-crm/issues',
  },
]

// module slug -> [label, group label shown above the title]
const MODULES: Record<string, [string, string]> = {
  dashboard: ['Dashboard', 'Overview'],
  employee: ['Employee', 'People & Organization'],
  onboarding: ['Onboarding', 'People & Organization'],
  offboarding: ['Offboarding', 'People & Organization'],
  attendance: ['Attendance', 'Time & Leave'],
  leave: ['Leave', 'Time & Leave'],
  payroll: ['Payroll', 'Payroll'],
  recruitment: ['Recruitment', 'Talent & Culture'],
  performance: ['Performance', 'Talent & Culture'],
  surveys: ['Surveys', 'Talent & Culture'],
  project: ['Project', 'Work & Operations'],
  asset: ['Assets', 'Work & Operations'],
  helpdesk: ['Tickets (Helpdesk)', 'Work & Operations'],
  report: ['Reports', 'Insights'],
  settings: ['Settings', 'Administration'],
  'getting-started': ['Getting started', 'Start here'],
  concepts: ['How Horilla HR Fits Together', 'Reference'],
  glossary: ['Glossary', 'Reference'],
}

// The CRM guide: module slug -> [label, group label shown above the title]
const CRM_MODULES: Record<string, [string, string]> = {
  sales: ['Sales', 'Sales & Marketing'],
  people: ['People', 'Customers'],
  analytics: ['Analytics', 'Insights'],
  myjobs: ['My Jobs', 'Work'],
  schedule: ['Schedule', 'Time & Activities'],
  mobile: ['Mobile', 'Personal'],
  settings: ['Settings', 'Administration'],
  mysettings: ['My Settings', 'Personal'],
}

// The guides that get the full page treatment (breadcrumb, group label, guide row,
// numbered sections, footer). `base` is the guide's own home page.
const GUIDES = [
  {
    id: 'hr',
    prefix: 'hr/functional/v2/',
    base: '/hr/functional/v2',
    modules: MODULES,
    home: ['Introduction', 'Start here'] as [string, string],
    homeGuide: 'Horilla HR guide',
  },
  {
    id: 'crm',
    prefix: 'crm/functional/v1.0/',
    base: '/crm/functional/v1.0',
    modules: CRM_MODULES,
    home: ['Introduction', 'Start here'] as [string, string],
    homeGuide: 'Horilla CRM guide',
  },
]

const rel = computed(() => page.value.relativePath || '')
const guide = computed(() => GUIDES.find((g) => rel.value.startsWith(g.prefix)) || null)
const isGuide = computed(() => !!guide.value)
const isFunc = computed(() => guide.value?.id === 'hr')
const isCrm = computed(() => guide.value?.id === 'crm')
const section = computed(() => SECTIONS.find((x) => rel.value.startsWith(x.prefix)) || null)
const parts = computed(() =>
  guide.value
    ? rel.value
        .slice(guide.value.prefix.length)
        .replace(/\.md$/, '')
        .split('/')
        .filter((p) => p && p !== 'index')
    : []
)
const slug = computed(() => parts.value[0] || '')
const meta = computed<[string, string] | null>(() => {
  if (!guide.value) return null
  if (!slug.value) return guide.value.home
  return guide.value.modules[slug.value] || null
})
const moduleLabel = computed(() => (meta.value ? meta.value[0] : ''))
const group = computed(() => (meta.value ? meta.value[1] : ''))
const isLanding = computed(() => parts.value.length <= 1)
const moduleLink = computed(() => {
  const base = guide.value ? guide.value.base : ''
  if (isCrm.value) return `${base}/${slug.value}/`
  return slug.value === 'leave' ? `${base}/leave/` : `${base}/${slug.value}`
})
// the CRM page titles end in "Functional Guide", which is too long for a breadcrumb
const title = computed(() => (page.value.title || '').replace(/\s*[–—:-]\s*Functional Guide\s*$/i, ''))
const guideLabel = computed(() => {
  if (!slug.value) return guide.value ? guide.value.homeGuide : ''
  if (slug.value === 'getting-started') return 'Getting started'
  if (slug.value === 'concepts' || slug.value === 'glossary') return 'Reference'
  return `${moduleLabel.value} guide`
})

// "Last updated" for the meta row, from the same page data the footer used
const lastUpdatedLabel = computed(() => {
  const t = page.value.lastUpdated
  if (!t) return ''
  return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
})

// Scroll reveal: the blocks after the title fade and rise into place as they scroll into
// view, one after another when several appear together. The hiding itself is CSS (see
// hz-design.css), switched on by the early script in the page head, so nothing flashes.
let revealObserver: IntersectionObserver | null = null

function setupReveal() {
  if (typeof window === 'undefined') return
  revealObserver?.disconnect()
  revealObserver = null
  if (!isGuide.value || !document.documentElement.classList.contains('hz-js')) return
  const h1 = document.querySelector('.vp-doc h1')
  const box = h1 && h1.parentElement
  if (!h1 || !box) return
  const items = Array.from(box.children).filter((el) => el !== h1) as HTMLElement[]
  const waiting = new Set<HTMLElement>(items)
  const show = (el: HTMLElement, delay: number) => {
    el.style.setProperty('--hz-d', delay + 'ms')
    el.classList.add('hz-in')
    revealObserver?.unobserve(el)
    waiting.delete(el)
    // while hidden, a block is kept on its own compositing layer so the fade starts
    // without a hitch; once it has finished, that hint is released again (see CSS)
    window.setTimeout(() => el.classList.add('hz-done'), 700 + delay)
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      const shown = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      shown.forEach((e, i) => show(e.target as HTMLElement, Math.min(i * 70, 280)))
      // a jump (anchor link, reload mid-page) skips blocks without ever showing them:
      // anything now above the viewport is shown at once, nobody sees it fade
      waiting.forEach((el) => {
        if (el.getBoundingClientRect().bottom < 0) show(el, 0)
      })
    },
    // start a little before a block reaches the bottom edge, so a steady scroll
    // does not run ahead of the fade and show empty space
    { rootMargin: '0px 0px 4% 0px', threshold: 0 }
  )
  items.forEach((el) => revealObserver!.observe(el))
}

function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// the small "guide | version | last updated" row sits under the lead paragraph
// (or straight under the title when the page does not start with a paragraph)
function decorate() {
  if (typeof document === 'undefined') return
  document.querySelectorAll('.hz-meta').forEach((n) => n.remove())
  if (!isGuide.value) return
  const doc = document.querySelector('.vp-doc')
  const h1 = doc && doc.querySelector('h1')
  if (!h1) return
  const next = h1.nextElementSibling
  const anchor = next && next.tagName === 'P' ? next : h1
  const row = document.createElement('div')
  row.className = 'hz-meta'
  const parts = [
    '<span class="hz-tile"></span>',
    '<span>' + guideLabel.value + '</span>',
    '<span class="hz-sep"></span>',
    '<span>Version ' + (section.value ? section.value.version : VERSION) + '</span>',
  ]
  if (lastUpdatedLabel.value) {
    parts.push('<span class="hz-sep"></span>', '<span>Last updated ' + lastUpdatedLabel.value + '</span>')
  }
  row.innerHTML = parts.join('')
  anchor.insertAdjacentElement('afterend', row)
}

onMounted(() =>
  nextTick(() => {
    decorate()
    setupReveal()
  })
)
onBeforeUnmount(() => revealObserver?.disconnect())
watch(
  () => page.value.relativePath,
  () =>
    nextTick(() =>
      setTimeout(() => {
        decorate()
        setupReveal()
      }, 30)
    ),
  { flush: 'post' }
)
</script>

<template>
  <div :class="['hz-root', { 'hz-func': isFunc, 'hz-crm': isCrm, 'hz-guide': isGuide }]">
    <Layout>
      <template #sidebar-nav-before>
        <div class="hz-browse">Browse</div>
      </template>

      <template #sidebar-nav-after>
        <div v-if="section" class="hz-side-foot">
          <span class="hz-dot"></span>
          <span>{{ section.product }} {{ section.version }}</span>
          <span class="hz-mid">·</span>
          <a :href="section.issues" target="_blank" rel="noopener">Report an issue</a>
        </div>
      </template>

      <template #nav-bar-content-after>
        <a
          class="hz-version-pill"
          :href="DEMO_URL"
          target="_blank"
          rel="noopener"
          :aria-label="section ? `Version ${section.version}. Try the live demo` : 'Try the live demo'"
        >
          <span v-if="section" class="hz-vp-ver"><span class="hz-dot hz-dot-brand"></span>Version {{ section.version }}</span>
          <span class="hz-vp-demo" :class="{ solo: !section }">Try demo<span class="hz-demo-arrow" aria-hidden="true"></span></span>
        </a>
      </template>

      <template #nav-screen-content-after>
        <a class="hz-demo-screen" :href="DEMO_URL" target="_blank" rel="noopener">Try demo<span class="hz-demo-arrow" aria-hidden="true"></span></a>
      </template>

      <template #doc-before>
        <nav v-if="isGuide && meta" class="hz-crumbs" aria-label="Breadcrumb">
          <a :href="`${guide?.base}/`">Documentation</a>
          <template v-if="slug">
            <span class="hz-chev"></span>
            <a v-if="!isLanding" :href="moduleLink">{{ moduleLabel }}</a>
            <span v-else class="hz-current">{{ moduleLabel }}</span>
          </template>
          <template v-if="!isLanding">
            <span class="hz-chev"></span>
            <span class="hz-current">{{ title }}</span>
          </template>
        </nav>
        <div v-if="isGuide && group" class="hz-eyebrow"><span class="hz-dot"></span>{{ group }}</div>
      </template>

      <template #doc-after>
        <div v-if="isGuide && meta" class="hz-foot">
          <div>
            <span class="hz-foot-label">You're reading</span>
            <strong>{{ moduleLabel }} · {{ section ? `${section.product} ${section.version}` : `Horilla ${VERSION}` }}</strong>
          </div>
          <button type="button" class="hz-top" @click="toTop">Back to top <span class="hz-up"></span></button>
        </div>
      </template>
    </Layout>
  </div>
</template>
