// Defaults for every post in src/writing/.
// URLs match the Hugo site: /writing/:year/:month/:slugified-title/
export default {
  layout: "post.njk",
  section: "writing",
  eleventyComputed: {
    permalink(data) {
      if (data.draft) return false;
      if (data.permalink) return data.permalink;
      const d = new Date(data.page.date);
      const yyyy = d.getUTCFullYear();
      const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
      const slug = this.slugify(data.title);
      return `/writing/${yyyy}/${mm}/${slug}/`;
    },
    eleventyExcludeFromCollections: (data) => Boolean(data.draft),
  },
};
