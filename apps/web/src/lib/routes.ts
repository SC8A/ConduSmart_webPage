import { courses } from "../data/content";
import { guides } from "../data/guides";

export const sections = [
  {
    title: "Cursos de conducción",
    items: courses.map((c) => ({
      name: c.name + " " + c.code,
      path: "/cursos/" + c.slug + "/",
    })),
  },
  {
    title: "Guías de trámites",
    items: guides.map((g) => ({
      name: g.name,
      path: "/tramites/" + g.slug + "/",
    })),
  },
];
export const paths = [
  "/",
  ...sections.flatMap((s) => s.items.map((i) => i.path)),
];
