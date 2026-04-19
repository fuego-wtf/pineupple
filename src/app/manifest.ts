import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pineupple",
    short_name: "Pineupple",
    description:
      "Pineupple is a quiet place to say the thing you haven't said yet. Private by design, human in tone.",
    start_url: "/",
    display: "standalone",
    background_color: "#efeee9",
    theme_color: "#efeee9",
    lang: "en-US",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

