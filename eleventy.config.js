import yaml from "js-yaml";
import { feedPlugin } from "@11ty/eleventy-plugin-rss";

const FONTS = "node_modules/@fontsource";

export default function (eleventyConfig) {
  // YAML data files (src/_data/*.yaml)
  eleventyConfig.addDataExtension("yaml,yml", (contents) => yaml.load(contents));

  // Static assets: everything in /static is served from the site root
  eleventyConfig.addPassthroughCopy({ static: "/" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "/assets" });

  // Self-hosted fonts (no third-party requests)
  eleventyConfig.addPassthroughCopy({
    [`${FONTS}-variable/jost/files/jost-latin-wght-normal.woff2`]: "/fonts/jost-latin-wght-normal.woff2",
    [`${FONTS}-variable/jost/files/jost-latin-wght-italic.woff2`]: "/fonts/jost-latin-wght-italic.woff2",
    [`${FONTS}/libre-baskerville/files/libre-baskerville-latin-400-normal.woff2`]: "/fonts/libre-baskerville-400.woff2",
    [`${FONTS}/libre-baskerville/files/libre-baskerville-latin-400-italic.woff2`]: "/fonts/libre-baskerville-400-italic.woff2",
    [`${FONTS}/libre-baskerville/files/libre-baskerville-latin-700-normal.woff2`]: "/fonts/libre-baskerville-700.woff2",
  });

  // Writing collection, newest first
  eleventyConfig.addCollection("writing", (api) =>
    api.getFilteredByGlob("src/writing/*.md").sort((a, b) => b.date - a.date)
  );

  // Filters
  const fmt = (d, opts) => new Date(d).toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
  eleventyConfig.addFilter("longDate", (d) => fmt(d, { year: "numeric", month: "long", day: "numeric" }));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("year", (d) => (d === "now" ? new Date() : new Date(d)).getUTCFullYear());
  eleventyConfig.addFilter("readBooks", (books = []) =>
    books
      .filter((b) => b.status === "read")
      .sort((a, b) => String(b.date_read || "").localeCompare(String(a.date_read || "")))
  );
  eleventyConfig.addFilter("currentlyReading", (books = []) => books.filter((b) => b.status === "reading"));
  eleventyConfig.addFilter("head", (arr = [], n) => arr.slice(0, n));
  eleventyConfig.addFilter("plain",(html = "") =>
    String(html).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
  );

  // RSS feed for writing (same /feed.xml path the Jekyll site used)
  eleventyConfig.addPlugin(feedPlugin, {
    type: "rss",
    outputPath: "/feed.xml",
    collection: { name: "writing", limit: 20 },
    metadata: {
      language: "en",
      title: "Eric Treacy",
      subtitle: "The blog, projects, and internet propensity of Eric Treacy",
      base: "https://etreacy.me/",
      author: { name: "Eric Treacy" },
    },
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"],
  };
}
