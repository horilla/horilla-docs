import json5 from "json5"; // Import the JSON5 parser
import fs from "fs"; // Node.js file system module
import { fileURLToPath, URL } from "node:url"; // URL utilities from Node.js
import { logPlugin } from "./vitepress-plugin-log"; // Import the custom plugin
import { defineConfig } from "vitepress";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { crmHeadings } from "./crm-headings.mjs";

// "Last updated" comes from git. A page that is new or edited but not yet committed has no
// date, or the date of an older commit, so for those pages use the file's own modified time.
// On a clean checkout (Vercel) nothing is dirty and the git dates are used as they are.
const dirtyDocs = new Set();
try {
  const out = execFileSync("git", ["status", "--porcelain=v1", "-z", "-uall", "--", "docs"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  const parts = out.split("\0");
  for (let i = 0; i < parts.length; i++) {
    const entry = parts[i];
    if (entry.length < 4) continue;
    const code = entry.slice(0, 2);
    if (code.includes("D")) continue;
    if (code.includes("R") || code.includes("C")) i++; // the next token is the old name
    dirtyDocs.add(entry.slice(3));
  }
} catch {
  // not a git checkout: keep VitePress's own dates
}

// Read and parse the JSON5 files for the sidebars
const hrTechSidebarPathv2 = "./docs/hr/technical/v2.0/sidebar.json5";
const hrTechnicalSidebarv2 = json5.parse(
  fs.readFileSync(hrTechSidebarPathv2, "utf8")
);

// const fSidebarPathv1 = './docs/hr/functional/nav.json5';
// const fSidebarv1 = json5.parse(fs.readFileSync(fSidebarPathv1, 'utf8'));

const hrFuncSidebarPathv1 = "./docs/hr/functional/v1.0/sidebar.json5";
const hrFuncSidebarv1 = json5.parse(fs.readFileSync(hrFuncSidebarPathv1, "utf8"));

const hrFuncSidebarPathv2 = "./docs/hr/functional/v2.4/sidebar.json5";
const hrFuncSidebarv2 = json5.parse(fs.readFileSync(hrFuncSidebarPathv2, "utf8"));

const crmFuncSidebarPathv1 = "./docs/crm/functional/v1.0/sidebar.json5";
const crmFuncSidebarv1 = json5.parse(fs.readFileSync(crmFuncSidebarPathv1, "utf8"));

// Export the VitePress configuration
export default defineConfig({
  cleanUrls: true,
  ignoreDeadLinks: [
    // ignore ALL localhost links
    /^https?:\/\/localhost/,

    // (optional) ignore specific known placeholders if you have any
    'http://localhost:8000'
  ],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    // marks the page as able to run the scroll-reveal effect before the first paint,
    // so there is no flash of content that is about to fade in
    ['script', {}, "(function(){try{if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('hz-js')}}catch(e){}})();"]
  ],


  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBar\.vue$/,
          replacement: fileURLToPath(
            new URL("./theme/components/NavLayout.vue", import.meta.url)
          ),
        },
        {
          find: /^.*\/VPNavBarMenu\.vue$/,
          replacement: fileURLToPath(
            new URL("./theme/components/VPNavBarMenu.vue", import.meta.url)
          ),
        },
        {
          find: /^.*\/VPCarbonAds\.vue$/,
          replacement: fileURLToPath(
            new URL("./theme/components/VPCarbonAds.vue", import.meta.url)
          ),
        },
      ],
    },
  },

  markdown: {
    config: crmHeadings,
  },

  title: "Horilla Docs",
  lastUpdated: true,
  transformPageData(pageData) {
    if (!pageData.relativePath || !dirtyDocs.has("docs/" + pageData.relativePath)) return;
    try {
      const stat = fs.statSync(path.join("docs", pageData.relativePath));
      pageData.lastUpdated = Math.round(stat.mtimeMs);
    } catch {
      // keep whatever VitePress found
    }
  },
  optimizeDeps: {
    include: ["vitepress/theme"],
  },
  server: {
    watch: {
      usePolling: true, // Enables polling for file changes
    },
  },
  themeConfig: {
    carbonAds: {
      link: "blah",
    },
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "Search documentation…", buttonAriaLabel: "Search documentation" },
        },
      },
    },
    logo: {
      light: "/logo-icon.png",
      dark: "/horilla-logo-dark.png",
    },
    // Navigation bar configuration
    nav: [
      {
        link: "https://horilla.com",
        text: "Home",
      },
      {
        link: "https://github.com/horilla-opensource/horilla",
        text: '<span class="git-icon"><span>',
      },
      // {
      //   link: "/hr/technical/v2.0/",
      //   text: "Tech Docs",
      //   activeMatch: "/hr/functional/",
      // },
      {
        text: "Docs",
        items: [
          { text: "HR", link: "/hr/functional/v2.4/" },
          { text: "CRM", link: "/crm/functional/v1.0/" },
          { text: "HR Technical", link: "/hr/technical/v2.0/" }
        ]
      },
      // {
      //   text: '<span id="activeVersion" >v2.0</span>',
      //   items: [{ text: "v2.0", link: "/hr/technical/v2.0/" }],
      //   activeMatch: "/hr/technical/",
      // },
      // {
      //   text: '<span id="activeVersion" >v1.0</span>',
      //   items: [
      //     // { text: 'v1.0', link: '/hr/functional/v1.0/' },
      //     { text: "v1.0", link: "/hr/functional/v1.0/" },
      //   ],
      //   activeMatch: "/hr/functional/",
      // },
      // {
      //   text: '<span id="activeVersion" >v1.0</span>',
      //   items: [
      //     // { text: 'v1.0', link: '/hr/functional/v1.0/' },
      //     { text: "v1.0", link: "/crm/functional/v1.0/" },
      //   ],
      //   activeMatch: "/crm/functional/",
      // },
    ],

    // Sidebar configuration
    sidebar: {
      "/": hrFuncSidebarv2,
      "/hr/functional/v1.0/": hrFuncSidebarv1,
      "/hr/functional/v2.4/": hrFuncSidebarv2,
      "/crm/functional/v1.0/": crmFuncSidebarv1,
      "/hr/technical/v2.0/": hrTechnicalSidebarv2,
    },

    // Add plugins
    plugins: [logPlugin()],
  },
});
