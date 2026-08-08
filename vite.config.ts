import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

function sitemapPlugin(): Plugin {
  return {
    name: "generate-sitemap",
    async closeBundle() {
      const fs = await import("fs");
      const DOMAIN = "https://airdrops.rockztricks.com";

      const staticPages = [
        { path: "/", changefreq: "daily", priority: "1.0" },
        { path: "/airdrops", changefreq: "daily", priority: "0.9" },
        { path: "/blog", changefreq: "daily", priority: "0.9" },
        { path: "/calendar", changefreq: "weekly", priority: "0.7" },
        { path: "/about", changefreq: "monthly", priority: "0.6" },
        { path: "/privacy-policy", changefreq: "monthly", priority: "0.3" },
        { path: "/disclaimer", changefreq: "monthly", priority: "0.3" },
      ];

      let postUrls: string[] = [];
      try {
        const res = await fetch("https://wwp.rockztricks.com/wp-json/wp/v2/posts?per_page=100&_fields=slug,modified");
        if (res.ok) {
          const posts = (await res.json()) as Array<{ slug: string; modified: string }>;
          postUrls = posts.map((p) => {
            const lastmod = new Date(p.modified).toISOString().split("T")[0];
            return `  <url>
    <loc>${DOMAIN}/${p.slug}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
          });
        }
      } catch {
        console.warn("Failed to fetch WP posts for sitemap");
      }

      const staticXml = staticPages
        .map(
          (p) => `  <url>
    <loc>${DOMAIN}${p.path}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
        )
        .join("\n");

      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticXml}
${postUrls.join("\n")}
</urlset>`;

      fs.writeFileSync(path.resolve(__dirname, "dist", "sitemap.xml"), sitemap);
      console.log("✅ sitemap.xml generated");
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    sitemapPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    cssCodeSplit: true,
    cssMinify: true,
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("onesignal")) return "onesignal";
            if (id.includes("react-router")) return "router";
            if (id.includes("lucide")) return "icons";
            if (id.includes("recharts") || id.includes("d3")) return "charts";
            if (id.includes("/react/") || id.includes("react-dom")) return "react-vendor";
            return "vendor";
          }
        },
      },
    },
  },
}));
