import type { MetadataRoute } from "next";
import { activeCategories, visibleTools } from "@/data/toolsRegistry";
import { editorialGuides } from "@/data/editorialGuides";
import { siteConfig } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
 const paths = ["", "/all-tools", "/guides", "/editorial-policy", "/about", "/contact", "/privacy-policy", "/terms", "/disclaimer", ...visibleTools.map(tool=>"/tools/"+tool.slug), ...activeCategories.map(category=>"/category/"+category.slug), ...editorialGuides.map(guide=>"/guides/"+guide.slug)];
 return paths.map(path=>({url:siteConfig.url+path}));
}
