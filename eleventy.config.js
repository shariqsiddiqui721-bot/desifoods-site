export default function (c) {
  c.addPassthroughCopy({ "src/images": "images", "src/style.css": "style.css", "src/_headers": "_headers", "src/app.js": "app.js", "src/home-refresh.css": "home-refresh.css", "src/home-refresh.js": "home-refresh.js" });
  c.addCollection("posts", (api) => api.getFilteredByGlob("src/posts/*.md").sort((a, b) => b.date - a.date));
  c.addFilter("ytid", (u = "") => (String(u).match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/) || [])[1] || "");
  c.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  c.addFilter("niceDate", (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  c.addFilter("abs", (p, base) => new URL(p || "/", base).href);
  c.addFilter("tel", (p) => "+92" + String(p).replace(/\D/g, "").replace(/^0/, ""));
  c.addFilter("enc", (s) => encodeURIComponent(s));
  c.addFilter("jsonld", (o) => JSON.stringify(o).replace(/</g, "\\u003c"));
  return { dir: { input: "src", output: "_site" }, htmlTemplateEngine: "njk", markdownTemplateEngine: false };
}
