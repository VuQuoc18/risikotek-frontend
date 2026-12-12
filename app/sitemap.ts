import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: "https://risikotek.com", lastModified, changeFrequency: "monthly", priority: 1.0 },
    { url: "https://risikotek.com/investigation-galaxy", lastModified, changeFrequency: "monthly", priority: 0.9 },
  ];
}
