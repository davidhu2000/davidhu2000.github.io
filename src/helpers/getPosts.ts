import type { MarkdownInstance } from "astro";

import type { IPostFrontmatter } from "./frontmatter";

export type TPost = MarkdownInstance<IPostFrontmatter>;

export function getPosts() {
  const posts = import.meta.glob<TPost>("../pages/blog/*.{md,mdx}", { eager: true });
  return Object.values(posts).sort(
    (a, b) => Date.parse(b.frontmatter.pubDate) - Date.parse(a.frontmatter.pubDate)
  );
}
