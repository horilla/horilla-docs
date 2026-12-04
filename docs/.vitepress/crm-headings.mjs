// Build-time tidy-up of the heading structure of the CRM guides (docs/crm/).
//
// The CRM guides were exported from word-processor files, so their headings are uneven:
//   - a few pages have no h1: the title is an h2 (or even an h3) and the sections sit one
//     or two levels below it
//   - settings/index and mysettings/index have two h1s
//   - some sections are h2 although they are numbered like sub-sections ("1.3 Card View")
//   - many headings start with a typed number ("1. Introduction", "1.1 Leads Overview")
//
// The guide pages now show a numbered badge on every main heading, so the headings need a
// regular structure and no second set of typed numbers. The markdown files themselves are
// not touched; this only changes how they are rendered. The rule runs after the anchor
// plugin, so every heading keeps the id (and link) it always had.

const SUB_NUMBER = /^\s*\d+\.\d+/ // "1.3 Card View"
const MAIN_NUMBER = /^\d+[.)]\s+/ // "1. Introduction"
const ANY_NUMBER = /^\d+(?:\.\d+)*[.)]?\s+/ // "1.1 Leads Overview", "2. Key Features"

function setLevel(h, level) {
  const l = Math.min(Math.max(level, 1), 6)
  h.level = l
  h.open.tag = 'h' + l
  h.close.tag = 'h' + l
  h.open.markup = '#'.repeat(l)
  h.close.markup = '#'.repeat(l)
}

// text of the heading as it will be read, to decide on the typed number
function plainText(h) {
  const kids = (h.inline && h.inline.children) || []
  return kids
    .filter((c) => c.type === 'text')
    .map((c) => c.content)
    .join('')
}

// remove a typed number from the start of the heading (it may sit inside bold text)
function stripNumber(h, pattern) {
  const kids = (h.inline && h.inline.children) || []
  for (const c of kids) {
    if (c.type === 'strong_open' || c.type === 'em_open') continue
    if (c.type === 'text' && c.content === '') continue // markdown-it leaves empty text tokens
    if (c.type === 'text') {
      const m = c.content.match(pattern)
      if (m) c.content = c.content.slice(m[0].length)
    }
    break
  }
}

export function crmHeadings(md) {
  md.core.ruler.push('hz_crm_headings', (state) => {
    const rel = (state.env && state.env.relativePath) || ''
    if (!rel.startsWith('crm/')) return

    const tokens = state.tokens
    const heads = []
    for (let i = 0; i < tokens.length; i++) {
      if (tokens[i].type === 'heading_open') {
        heads.push({
          open: tokens[i],
          inline: tokens[i + 1],
          close: tokens[i + 2],
          level: Number(tokens[i].tag.slice(1)),
        })
      }
    }
    if (!heads.length) return

    const h1s = heads.filter((h) => h.level === 1)
    if (h1s.length === 0) {
      // the first heading is the page title; the next level down becomes h2, and so on
      const [first, ...rest] = heads
      if (rest.length) {
        const main = Math.min(...rest.map((h) => h.level))
        rest.forEach((h) => setLevel(h, h.level - main + 2))
      }
      setLevel(first, 1)
    } else {
      // a second h1 is a section heading
      h1s.slice(1).forEach((h) => setLevel(h, 2))
    }

    // an h2 that is numbered like a sub-section ("1.3 Card View") is a sub-heading
    let seenH2 = false
    for (const h of heads) {
      if (h.level !== 2) continue
      if (seenH2 && SUB_NUMBER.test(plainText(h))) setLevel(h, 3)
      seenH2 = true
    }

    // the badge carries the numbering of main headings; sub-headings lose their typed number
    for (const h of heads) {
      if (h.level === 2) stripNumber(h, MAIN_NUMBER)
      else if (h.level === 3) stripNumber(h, ANY_NUMBER)
    }
  })
}
