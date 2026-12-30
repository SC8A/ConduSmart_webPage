import { defineType, defineField } from "sanity";
const alt = defineField({
  name: "alt",
  title: "Descripción de la imagen",
  type: "string",
  validation: (r) => r.required(),
});
export const homepage = defineType({
  name: "homepage",
  title: "Página de inicio",
  type: "document",
  preview: {
    select: { id: "_id" },
    prepare: ({ id }) => ({
      title:
        "Página de inicio" +
        (id?.includes("course-") ? " " + id.split("-").pop() : ""),
    }),
  },
  fields: [
    ...["driver", "moto"].map((name, i) =>
      defineField({
        name,
        title: i ? "Foto de moto" : "Foto de portada",
        type: "image",
        fields: [alt],
      }),
    ),
    defineField({
      name: "prices",
      type: "object",
      title: "Tarifas anteriores",
      hidden: true,
      readOnly: true,
      description:
        "Para actualizar los precios, abre Cursos y tarifas. Cada curso publicado sustituye su tarifa anterior.",
      fields: ["A2", "B1", "C1"].map((name) =>
        defineField({
          name,
          title: name,
          type: "number",
          validation: (r) => r.integer().positive().min(1),
        }),
      ),
    }),
    defineField({
      name: "promo",
      title: "Aviso anterior",
      type: "array",
      hidden: true,
      of: [
        {
          type: "object",
          name: "campaign",
          fields: [{ name: "enabled", type: "boolean" }],
        },
      ],
    }),
  ],
});

export const promotions = defineType({
  name: "promotions",
  title: "Promociones",
  type: "document",
  preview: {
    select: { id: "_id" },
    prepare: ({ id }) => ({
      title:
        "Promociones" +
        (id?.includes("course-") ? " " + id.split("-").pop() : ""),
    }),
  },
  fields: [
    defineField({
      name: "promo",
      title: "Aviso promocional",
      description:
        "Se muestra el primer aviso activo y vigente de la lista, junto a los cursos y como aviso flotante una vez al día. Publicar este módulo sustituye el aviso anterior.",
      type: "array",
      validation: (r) => r.max(20),
      of: [
        {
          type: "object",
          name: "campaign",
          title: "Campaña",
          fields: [
            defineField({
              name: "enabled",
              title: "Activa",
              type: "boolean",
              initialValue: false,
            }),
            defineField({
              name: "title",
              title: "Título junto a los cursos",
              type: "string",
              validation: (r) => r.max(80),
            }),
            defineField({
              name: "image",
              title: "Imagen",
              type: "image",
              validation: (r) => r.required().assetRequired(),
            }),
            alt,
            defineField({
              name: "message",
              title: "Tema de consulta por WhatsApp",
              description: "Por ejemplo, la promoción de enero",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "start",
              title: "Inicio",
              type: "datetime",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "end",
              title: "Fin",
              type: "datetime",
              validation: (r) =>
                r.required().custom((end, ctx) => {
                  const start = (ctx.parent as { start?: string })?.start;
                  return (
                    !start ||
                    !end ||
                    Date.parse(end) > Date.parse(start) ||
                    "El fin debe ser posterior al inicio"
                  );
                }),
            }),
          ],
        },
      ],
    }),
  ],
});
