import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/vendre-sur-whatsapp", "/reservation-whatsapp", "/tarifs", "/auth/register", "/mentions-legales", "/confidentialite"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
