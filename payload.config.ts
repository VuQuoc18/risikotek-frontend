import path from "path";
import { fileURLToPath } from "url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Media } from "./cms/collections/media";
import { Pages } from "./cms/collections/pages";
import { Users } from "./cms/collections/users";
import { SiteSettings } from "./cms/globals/site-settings";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || "",
  admin: {
    user: Users.slug,
    avatar: "default",
    importMap: { baseDir: dirname },
    meta: {
      titleSuffix: " · RisikoTek CMS",
      icons: [
        { rel: "icon", type: "image/x-icon", url: "/favicon.ico" },
        { rel: "apple-touch-icon", type: "image/png", url: "/apple-icon.png" },
      ],
    },
  },
  collections: [Pages, Media, Users],
  globals: [SiteSettings],
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  db: postgresAdapter({
    // Vercel's Neon integration provides DATABASE_URL (POSTGRES_URL on older stores), or
    // STORAGE_DATABASE_URL when the store was connected with the "STORAGE" prefix.
    pool: {
      connectionString:
        process.env.DATABASE_URL ||
        process.env.POSTGRES_URL ||
        process.env.STORAGE_DATABASE_URL ||
        "",
    },
    // Schema changes and the initial content go through migrations, which `npm run build` applies
    // (the seed migration reads images from /public, which only exists at build time on Vercel).
    push: false,
    migrationDir: path.resolve(dirname, "migrations"),
  }),
  sharp,
  plugins: [
    // Uploads go to Vercel Blob when its token is present; otherwise to local disk (development).
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
});
