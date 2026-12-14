import "dotenv/config";
import { defineConfig, fontProviders } from "astro/config";
import icon from "astro-icon";
import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  image: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.imgur.com",
      },
    ],
  },
  site: "https://crockettford.dev",
  trailingSlash: "never",

  integrations: [icon(), sitemap()],

  fonts: [
    {
      provider: fontProviders.local(),
      name: "Timeless Sans",
      cssVariable: "--font-timeless-sans",
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/fonts/TimelessSans-SansRegular.woff2"],
          },
          {
            weight: 400,
            style: "italic",
            src: ["./src/fonts/TimelessSans-SansRegularItalic.woff2"],
          },
          {
            weight: 500,
            style: "normal",
            src: ["./src/fonts/TimelessSans-SansMedium.woff2"],
          },
          {
            weight: 500,
            style: "italic",
            src: ["./src/fonts/TimelessSans-SansMediumItalic.woff2"],
          },
          {
            weight: 600,
            style: "normal",
            src: ["./src/fonts/TimelessSans-SansSemibold.woff2"],
          },
          {
            weight: 600,
            style: "italic",
            src: ["./src/fonts/TimelessSans-SansSemiboldItalic.woff2"],
          },
          {
            weight: 700,
            style: "normal",
            src: ["./src/fonts/TimelessSans-SansBold.woff2"],
          },
          {
            weight: 700,
            style: "italic",
            src: ["./src/fonts/TimelessSans-SansBoldItalic.woff2"],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Timeless Grotesk",
      cssVariable: "--font-timeless-grotesk",
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["./src/fonts/TimelessSans-GroteskRegular.woff2"],
          },
          {
            weight: 400,
            style: "italic",
            src: ["./src/fonts/TimelessSans-GroteskRegularItalic.woff2"],
          },
          {
            weight: 500,
            style: "normal",
            src: ["./src/fonts/TimelessSans-GroteskMedium.woff2"],
          },
          {
            weight: 500,
            style: "italic",
            src: ["./src/fonts/TimelessSans-GroteskMediumItalic.woff2"],
          },
          {
            weight: 600,
            style: "normal",
            src: ["./src/fonts/TimelessSans-GroteskSemibold.woff2"],
          },
          {
            weight: 600,
            style: "italic",
            src: ["./src/fonts/TimelessSans-GroteskSemiboldItalic.woff2"],
          },
          {
            weight: 700,
            style: "normal",
            src: ["./src/fonts/TimelessSans-GroteskBold.woff2"],
          },
          {
            weight: 700,
            style: "italic",
            src: ["./src/fonts/TimelessSans-GroteskBoldItalic.woff2"],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Timeless Serif",
      cssVariable: "--font-timeless-serif",
      options: {
        variants: [
          {
            weight: "200 700", // variable font range as a string
            style: "normal",
            src: ["./src/fonts/TimelessSerifVF.woff2"],
          },
        ],
      },
    },
    {
      provider: fontProviders.fontsource(),
      name: "Rethink Sans",
      cssVariable: "--font-rethink-sans",
    },
    {
      provider: fontProviders.fontsource(),
      name: "DM Mono",
      cssVariable: "--font-dm-mono",
    },
  ],

  output: "static",
  adapter: node({
    mode: "standalone",
  }),

  vite: {
    plugins: [tailwindcss()],
  },
});
