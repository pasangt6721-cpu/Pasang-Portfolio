import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pasang Gole (Pasang Tamang) — Full Stack Developer",
    short_name: "Pasang Gole",
    description:
      "Official portfolio of Pasang Gole (Pasang Tamang), Full Stack Developer & UI/UX Designer from Nepal.",
    start_url: "/",
    display: "standalone",
    background_color: "#F3EFE6",
    theme_color: "#171717",
    icons: [
      {
        src: "/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        src: "/favicon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
