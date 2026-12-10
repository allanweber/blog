import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://blog.allanweber.dev/",
    title: "Allan Weber",
    description:
      "Notes on Java, Kubernetes, cloud-native architecture and self-hosting.",
    author: "Allan Weber",
    profile: "https://blog.allanweber.dev/about",
    // Put public/og.jpg to use your own default share image.
    // When the file does not exist, the generated /og.png is used.
    ogImage: "og.jpg",
    lang: "en",
    timezone: "Europe/Amsterdam",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 5,
  },
  features: {
    lightAndDarkMode: false,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      // TODO: change to your repository
      url: "https://github.com/allanweber/blog/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  // TODO: check these URLs
  socials: [
    { name: "github", url: "https://github.com/allanweber" },
    { name: "linkedin", url: "https://www.linkedin.com/in/acassianoweber/" },
    { name: "instagram", url: "https://www.instagram.com/allanweberdev/" },
    { name: "x", url: "https://x.com/acassianoweber" },
  ],
  shareLinks: [
    { name: "linkedin", url: "https://www.linkedin.com/sharing/share-offsite/?url=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "bluesky", url: "https://bsky.app/intent/compose?text=" },
    { name: "hackernews", url: "https://news.ycombinator.com/submitlink?u=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
