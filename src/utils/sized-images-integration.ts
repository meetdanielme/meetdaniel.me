import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroConfig, AstroIntegration } from "astro";
import imageService from "astro/assets/services/sharp";

const urlPattern = /\/images\/sized\/(\d+)\/([^\s"',?#]+)\.webp/;

/**
 * Makes the smaller images that getSrcset() asks for: after a build, every one
 * that the finished pages mention, and in development each as it is requested.
 * It uses the image service that comes with Astro.
 */
export default function sizedImages(): AstroIntegration {
  let config: AstroConfig;

  const make = async (url: string) => {
    const [, width, file] = url.match(urlPattern)!;
    const source = join(
      fileURLToPath(config.publicDir),
      "images",
      decodeURIComponent(file),
    );
    const { data } = await imageService.transform(
      new Uint8Array(await readFile(source)),
      { src: source, width: Number(width), format: "webp", quality: 84 },
      config.image,
    );
    return data;
  };

  return {
    name: "sized-images",
    hooks: {
      "astro:config:done": (options) => {
        config = options.config;
      },
      "astro:server:setup": ({ server }) => {
        server.middlewares.use(async (request, response, next) => {
          if (!request.url?.match(urlPattern) || request.url.includes(".."))
            return next();
          try {
            const data = await make(request.url);
            response.setHeader("Content-Type", "image/webp");
            response.end(data);
          } catch {
            next();
          }
        });
      },
      "astro:build:generated": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const urls = new Set<string>();
        for (const file of await readdir(root, { recursive: true })) {
          if (!file.endsWith(".html")) continue;
          const html = await readFile(join(root, file), "utf8");
          for (const [url] of html.matchAll(new RegExp(urlPattern, "g")))
            urls.add(url);
        }
        const queue = [...urls];
        const work = async () => {
          for (let url = queue.pop(); url; url = queue.pop()) {
            const target = join(root, decodeURIComponent(url));
            await mkdir(dirname(target), { recursive: true });
            await writeFile(target, await make(url));
          }
        };
        await Promise.all(Array.from({ length: availableParallelism() }, work));
        logger.info(`Made ${urls.size} smaller images`);
      },
    },
  };
}
