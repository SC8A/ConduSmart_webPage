import { paths } from "../apps/web/src/lib/routes";

const host = "condusmart.com";
const root = "https://" + host;
const key = "f95a1cdf33ef4b04b5e3a2ac5db6d7ac";
const keyLocation = root + "/" + key + ".txt";
const args = process.argv.slice(2);
const submit = args.includes("--send");
const selected = [...new Set(args.filter((p) => p !== "--send"))];
if (selected.some((p) => !paths.includes(p)))
  throw Error("Indica rutas canónicas del sitemap, con barra final.");
const urlList = (selected.length ? selected : paths).map((path) => root + path);
const body = JSON.stringify({ host, key, keyLocation, urlList });
if ((await Bun.file("apps/web/public/" + key + ".txt").text()) !== key)
  throw Error("Clave local incorrecta");

async function published(url: string) {
  const response = await fetch(url, {
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  if (
    !response.ok ||
    /noindex|\bnone\b/i.test(response.headers.get("X-Robots-Tag") || "")
  )
    throw Error("URL no disponible: " + url);
  return response.text();
}

if (!submit) {
  console.log("Simulación sin envío", urlList);
} else {
  if ((await published(keyLocation)) !== key)
    throw Error("Falta publicar la clave de IndexNow");
  const sitemap = await published(root + "/sitemap.xml");
  for (const url of urlList) {
    const html = await published(url);
    if (
      !sitemap.includes("<loc>" + url + "</loc>") ||
      !html.includes('rel="canonical" href="' + url + '"') ||
      !html.includes(
        'name="robots" content="index, follow, max-image-preview:large"',
      )
    ) {
      throw Error("No se confirmó la publicación indexable de " + url);
    }
  }
  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    signal: AbortSignal.timeout(15000),
  });
  if (!result.ok) throw Error("IndexNow HTTP " + result.status);
  console.log("IndexNow HTTP", result.status, urlList);
}
