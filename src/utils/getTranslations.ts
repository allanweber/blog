import { getCollection, type CollectionEntry } from "astro:content";
import { getPostUrl } from "./getPostPaths";

export type Translation = {
  lang: "en" | "pt-br";
  url: string;
  post: CollectionEntry<"posts">;
};

const norm = (p: string) => p.replace(/\/+$/, "");

/** All versions (including itself) of the post that shares `translationKey`. */
export async function getTranslations(
  translationKey: string | undefined
): Promise<Translation[]> {
  if (!translationKey) return [];
  const posts = await getCollection(
    "posts",
    ({ data }) => !data.draft && data.translationKey === translationKey
  );
  return posts.map(post => ({
    lang: post.data.lang,
    url: getPostUrl(post.id, post.filePath, "en"),
    post,
  }));
}

/** Finds the post whose URL matches the current page path. */
export async function getPostByPath(pathname: string) {
  const posts = await getCollection("posts");
  return posts.find(
    post => norm(getPostUrl(post.id, post.filePath, "en")) === norm(pathname)
  );
}
