import type { MetadataRoute } from "next";
import { applicationPages } from "@/lib/applicationPages";
import { blogPosts } from "@/lib/blogPosts";
import { productPages } from "@/lib/productPages";
import { solutionPages } from "@/lib/solutionPages";
import { siteConfig } from "@/lib/site";
import { fishingLights, fishingPath } from "@/lib/fishingLights";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/products", "/products/35w-rgb-tuya-pool-light", "/catalog", "/about", "/factory", "/certificates", "/contact", "/solutions", "/blog"];
  const productRoutes = productPages.map((product) => `/products/${product.slug}`);
  const applicationRoutes = applicationPages.map((page) => `/applications/${page.slug}`);
  const solutionRoutes = solutionPages.map((solution) => `/solutions/${solution.slug}`);
  const blogRoutes = blogPosts.map((post) => `/blog/${post.slug}`);

  const fishingRoutes = [fishingPath, ...fishingLights.map(p => fishingPath + "/" + p.slug)];
  return [...staticRoutes, "/applications", ...fishingRoutes, ...productRoutes, ...applicationRoutes, ...solutionRoutes, ...blogRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/products") ? 0.85 : route.startsWith("/applications") ? 0.8 : route.startsWith("/blog") ? 0.75 : 0.7
  }));
}
