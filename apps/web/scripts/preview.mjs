import { cpSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../dist/", import.meta.url));
const target = fileURLToPath(new URL("../vista-local/", import.meta.url));
const files = readdirSync(source, { recursive: true });
if (!files.includes("index.html"))
  throw new Error("Primero compila el sitio estático");

for (const file of files) {
  const from = join(source, file);
  const to = join(target, file);
  if (!file.endsWith(".html")) {
    if (/\.(webp|css|js|woff2?|svg|png|ico)$/.test(file)) cpSync(from, to);
    continue;
  }
  const local = (path) => {
    const [route, fragment] = path.split("#");
    const resource = route.endsWith("/") ? route + "index.html" : route;
    const url = relative(dirname(from), join(source, resource))
      .split(sep)
      .join("/");
    return fragment ? url + "#" + fragment : url;
  };
  const html = readFileSync(from, "utf8")
    .replace(
      /(href|src)="(\/(?!\/)[^"]*)"/g,
      (_, attr, url) => attr + '="' + local(url) + '"',
    )
    .replace(
      /srcset="([^"]+)"/g,
      (_, set) =>
        'srcset="' +
        set.replace(
          /(^|, )(\/[^ ]+)/g,
          (_, prefix, url) => prefix + local(url),
        ) +
        '"',
    );
  cpSync(from, to);
  writeFileSync(to, html);
}
