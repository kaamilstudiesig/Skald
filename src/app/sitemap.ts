import type { MetadataRoute } from "next";
import { origin, services, work } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/", "/services", "/dartit", "/work", "/about", "/contact", "/privacy", "/terms",
    ...services.map(s => "/services/" + s.slug),
    ...work.filter(w => !w.sample).map(w => "/work/" + w.slug),
  ].map(path => ({ url: origin + path }));
}
