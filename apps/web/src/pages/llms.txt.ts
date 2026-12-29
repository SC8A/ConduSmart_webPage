import type { APIRoute } from "astro";
import { sections } from "../lib/routes";

export const GET: APIRoute = ({ site }) => {
  const lines = [
    "# ConduSmart",
    "",
    "> Escuela de conducción en Apartadó, Antioquia, Colombia. Las tarifas publicadas se consultan en la página de cada curso.",
    "",
    "- [Inicio y contacto](" + new URL("/#contacto", site) + ")",
  ];
  for (const section of sections) {
    lines.push("", "## " + section.title, "");
    for (const item of section.items)
      lines.push("- [" + item.name + "](" + new URL(item.path, site) + ")");
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
