import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import project from "../../config/sanity.json";
import { course, combos, contactInfo, procedures } from "./schemaTypes/modules";
import { homepage, promotions } from "./schemaTypes/homepage";

export default defineConfig({
  name: "condusmart",
  title: "ConduSmart",
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || project.projectId,
  dataset: process.env.SANITY_STUDIO_DATASET || project.dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("ConduSmart")
          .items([
            S.listItem()
              .id("cursos")
              .title("Cursos y tarifas")
              .child(
                S.list()
                  .title("Cursos y tarifas")
                  .items(
                    [
                      ["A2", "Moto"],
                      ["B1", "Carro particular"],
                      ["C1", "Servicio público"],
                    ].map(([code, name]) =>
                      S.listItem()
                        .id(code)
                        .title(code + " · " + name)
                        .child(
                          S.document()
                            .schemaType("course")
                            .documentId("course-" + code)
                            .title(code + " · " + name),
                        ),
                    ),
                  ),
              ),
            ...[
              ["combos", "Combos y tarifas", "combos"],
              ["promotions", "Promociones", "promotions"],
              ["paginaDeInicio", "Imágenes de inicio", "homepage"],
              ["contactInfo", "Contacto y redes", "contactInfo"],
              ["procedures", "Trámites", "procedures"],
            ].map(([id, title, type]) =>
              S.listItem()
                .id(id)
                .title(title)
                .child(
                  S.document().schemaType(type).documentId(type).title(title),
                ),
            ),
          ]),
    }),
  ],
  schema: {
    types: [homepage, course, combos, promotions, contactInfo, procedures],
  },
  document: {
    newDocumentOptions: () => [],
    actions: (actions) =>
      actions.filter(
        (item) => !["duplicate", "delete"].includes(item.action || ""),
      ),
  },
});
