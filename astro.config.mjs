import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import rehypePrettyCode from "rehype-pretty-code";

import { remarkReadingTime } from "./plugins/remark-reading-time.mjs";

/** @type {import('rehype-pretty-code').Options} */
const options = {
  keepBackground: false,
  onVisitLine(node) {
    // Prevent lines from collapsing in `display: grid` mode, and
    // allow empty lines to be copy/pasted
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
};

// https://astro.build/config
export default defineConfig({
  site: "https://davidhu.io",
  trailingSlash: process.env.NODE_ENV === "development" ? "ignore" : "never",
  integrations: [
    mdx(),
    sitemap({
      // Projects are deployed from their own repos under davidhu.io/<repo>/,
      // so Astro doesn't see them when it builds the sitemap.
      customPages: [
        "react-spinners/",
        "hold/",
        "internet-gpu/",
        "rift-kingdom/",
        "mob-tide/",
        "kube-knots/",
        "kube-knots/downloads/",
      ].map((path) => `https://davidhu.io/${path}`),
    }),
    icon({ iconDir: "src/components/icons" }),
  ],
  compressHTML: true,
  build: { inlineStylesheets: "always" },
  vite: { plugins: [tailwindcss()] },
  prefetch: true,
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      rehypePlugins: [[rehypePrettyCode, options]],
      remarkPlugins: [remarkReadingTime],
    }),
  },
});
