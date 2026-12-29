import project from "../config/sanity.json" with { type: "json" };

const projectId = process.env.PUBLIC_SANITY_PROJECT_ID || project.projectId;
const dataset = process.env.PUBLIC_SANITY_DATASET || project.dataset;
const url = new URL(
  "https://" + projectId + ".api.sanity.io/v2025-02-19/data/query/" + dataset,
);
url.searchParams.set("perspective", "published");
url.searchParams.set("query", 'count(*[_id=="homepage" && _type=="homepage"])');

try {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok)
    throw new Error("HTTP " + res.status + " al consultar el dataset público");
  const { result } = await res.json();
  if (result !== 0 && result !== 1) throw new Error("Respuesta inesperada");
  console.log(
    projectId + "/" + dataset,
    result
      ? "Conectado. Portada publicada."
      : "Conectado. Falta publicar Página de inicio en Studio.",
  );
} catch (error) {
  console.error(
    projectId + "/" + dataset,
    error.cause?.message || error.message,
  );
  process.exitCode = 1;
}
