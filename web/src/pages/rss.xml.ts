import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { cv } from "../data/cv";
import { getPosts } from "../lib/posts";
import { withBase } from "../lib/url";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${cv.name} · Blog`,
    description: "Notes on engineering leadership, platforms and AI.",
    site: context.site ?? "https://aasanchez.me",
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: withBase(`/blog/${post.id}/`),
    })),
  });
}
