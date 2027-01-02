import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/auth/register", "/mentions-legales", "/confidentialite"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
