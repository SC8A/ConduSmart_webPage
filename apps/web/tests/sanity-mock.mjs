import assert from "node:assert/strict";
import project from "../../../config/sanity.json" with { type: "json" };

const original = globalThis.fetch;
globalThis.fetch = async (input, options) => {
  const url = new URL(input);
  if (!url.hostname.endsWith(".api.sanity.io")) return original(input, options);
  assert.equal(url.hostname, project.projectId + ".api.sanity.io");
  assert.equal(url.pathname, "/v2025-02-19/data/query/" + project.dataset);
  assert.equal(url.searchParams.get("perspective"), "published");
  assert.match(url.searchParams.get("query"), /enabled==true/);
  const image = {
    url: "https://cdn.sanity.io/images/condutest/production/example.jpg",
    alt: "Imagen de prueba",
  };
  return Response.json({
    result: {
      driver: image,
      prices: { A2: 123456, B1: 111111, C1: 222222 },
      combos: { a2b1: 2125000, a2b1c1: 2040000 },
      catalog: [
        {
          _id: "course-B1",
          price: 333333,
          name: "Carro de prueba",
          topics: ["Práctica de prueba"],
        },
        { _id: "course-C1", price: null },
      ],
      contact: {
        phone: "573001234567",
        email: "test@example.org",
        address: "Dirección de prueba",
      },
      services: [
        { name: "Trámite de prueba", description: "Descripción del trámite" },
      ],
      campaigns: {
        items: [
          {
            ...image,
            start: "2020-01-01",
            end: "2021-01-01",
            message: "aviso vencido",
          },
          {
            ...image,
            start: "2000-01-01",
            end: "2100-01-01",
            message: "campaña activa",
          },
        ],
      },
      promo: {
        ...image,
        start: "2025-01-01T00:00:00Z",
        end: "2025-02-01T00:00:00Z",
        message: "la oferta de prueba",
      },
    },
  });
};
