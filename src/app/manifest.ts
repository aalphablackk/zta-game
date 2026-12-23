import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "ZTA — Zero to Alpha",
    short_name: "ZTA",
    description: "Build a life on your own terms.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#090b10",
    theme_color: "#090b10",
    icons: [192, 512].map(size => ({ src: "/pwa/icon-" + size + ".png", sizes: size + "x" + size, type: "image/png" })),
  };
}
