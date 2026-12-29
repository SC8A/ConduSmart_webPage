import { defineField, defineType } from "sanity";

export const course = defineType({
  name: "course",
  title: "Curso",
  type: "document",
  preview: {
    select: { id: "_id" },
    prepare: ({ id }) => ({
      title:
        "Curso" + (id?.includes("course-") ? " " + id.split("-").pop() : ""),
    }),
  },
  fields: [
    defineField({
      name: "name",
      title: "Nombre del curso",
      type: "string",
      validation: (r) => r.max(50),
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 3,
      validation: (r) => r.max(240),
    }),
    defineField({
      name: "price",
      title: "Precio en pesos colombianos",
      type: "number",
      description:
        "Al publicar, deja el precio vacío para mostrar solo la opción de consulta.",
      validation: (r) => r.integer().min(1),
    }),
    defineField({
      name: "topics",
      title: "Temas de práctica",
      type: "array",
      of: [{ type: "string" }],
      validation: (r) => r.max(8).unique(),
    }),
  ],
});

export const combos = defineType({
  name: "combos",
  title: "Combos y tarifas",
  type: "document",
  fields: [
    defineField({
      name: "a2b1",
      title: "A2 + B1 · Precio en COP",
      type: "number",
      validation: (r) => r.integer().min(1),
    }),
    defineField({
      name: "a2b1c1",
      title: "A2 + B1 + C1 · Precio en COP",
      type: "number",
      description:
        "No incluye los exámenes reglamentarios. Deja el precio vacío para ocultar el combo.",
      validation: (r) => r.integer().min(1),
    }),
  ],
});

export const contactInfo = defineType({
  name: "contactInfo",
  title: "Contacto",
  type: "document",
  preview: {
    select: { id: "_id" },
    prepare: ({ id }) => ({
      title:
        "Contacto" + (id?.includes("course-") ? " " + id.split("-").pop() : ""),
    }),
  },
  fields: [
    defineField({
      name: "phone",
      title: "Teléfono y WhatsApp",
      description: "Incluye 57 y los diez dígitos del celular.",
      type: "string",
      validation: (r) => r.regex(/^573\d{9}$/),
    }),
    defineField({ name: "email", title: "Correo", type: "email" }),
    defineField({
      name: "address",
      title: "Dirección completa en Apartadó",
      type: "string",
    }),
    ...["instagram", "facebook"].map((name) =>
      defineField({
        name,
        title: name === "instagram" ? "Instagram" : "Facebook",
        type: "url",
        validation: (r) => r.uri({ scheme: ["https"] }),
      }),
    ),
  ],
});

export const procedures = defineType({
  name: "procedures",
  title: "Trámites",
  type: "document",
  preview: {
    select: { id: "_id" },
    prepare: ({ id }) => ({
      title:
        "Trámites" + (id?.includes("course-") ? " " + id.split("-").pop() : ""),
    }),
  },
  fields: [
    defineField({
      name: "items",
      title: "Trámites en orden de aparición",
      type: "array",
      validation: (r) => r.required().min(1),
      of: [
        {
          name: "procedure",
          type: "object",
          title: "Trámite",
          fields: [
            defineField({
              name: "name",
              title: "Nombre",
              type: "string",
              validation: (r) => r.required(),
            }),
            defineField({
              name: "description",
              title: "Descripción",
              type: "text",
              rows: 3,
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "name", subtitle: "description" } },
        },
      ],
    }),
  ],
});
