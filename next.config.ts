import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Anciennes pages, réunies sur l'accueil
  redirects: async () => [
    { source: "/vendre-sur-whatsapp", destination: "/#vendre", permanent: true },
    { source: "/reservation-whatsapp", destination: "/#reserver", permanent: true },
    { source: "/tarifs", destination: "/#tarifs", permanent: true },
  ],
};

export default nextConfig;
