import project from "../../../../config/sanity.json";
import { courses, contact, services, chatFor } from "../data/content";

type Photo = { url: string; alt: string };
type Campaign = Photo & {
  title?: string;
  start: string;
  end: string;
  message: string;
};
type Course = {
  _id: string;
  name?: string;
  description?: string;
  price?: number;
  topics?: string[];
};
type Content = {
  driver?: Photo;
  moto?: Photo;
  prices?: Record<string, number>;
  promo?: Campaign;
  combos?: { a2b1?: number; a2b1c1?: number };
  catalog?: Course[];
  contact?: Partial<typeof contact>;
  services?: { name: string; description: string }[];
  campaigns?: { items?: Campaign[] };
};

const query = `{
  "prices": *[_id=="homepage"][0].prices,
  "driver": *[_id=="homepage"][0].driver{"url":asset->url,alt},
  "moto": *[_id=="homepage"][0].moto{"url":asset->url,alt},
  "promo": *[_id=="homepage"][0].promo[enabled==true][0]{title,start,end,message,"url":image.asset->url,alt},
  "combos": *[_id=="combos"][0]{a2b1,a2b1c1},
  "catalog": *[_type=="course"]{_id,name,description,price,topics},
  "contact": *[_id=="contactInfo"][0]{phone,email,address,instagram,facebook},
  "services": *[_id=="procedures"][0].items[]{name,description},
  "campaigns": *[_id=="promotions"][0]{"items":promo[enabled==true]{title,start,end,message,"url":image.asset->url,alt}}
}`;

async function load(): Promise<Content> {
  const id = import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? project.projectId;
  if (!id) return {};
  const dataset = import.meta.env.PUBLIC_SANITY_DATASET || project.dataset;
  try {
    const res = await fetch(
      "https://" +
        id +
        ".api.sanity.io/v2025-02-19/data/query/" +
        dataset +
        "?perspective=published&query=" +
        encodeURIComponent(query),
      { signal: AbortSignal.timeout(3500) },
    );
    if (!res.ok) throw new Error("Sanity " + res.status);
    return (await res.json()).result ?? {};
  } catch (e) {
    console.error("No se pudo consultar Sanity", e);
    return {};
  }
}

export async function settings() {
  const data = await load();
  const info = { ...contact };
  for (const key of Object.keys(info) as (keyof typeof info)[]) {
    const value = data.contact?.[key]?.trim();
    if (!value) continue;
    // La dirección anterior de Sanity solo identificaba la calle.
    if (key === "address" && value === "Carrera 103, Apartadó, Antioquia")
      continue;
    if (key === "phone" && !/^573\d{9}$/.test(value)) continue;
    if (
      (key === "instagram" || key === "facebook") &&
      !value.startsWith("https://")
    )
      continue;
    info[key] = value;
  }
  const prices: Record<string, number | undefined> = { ...data.prices };
  const catalog = courses.map((base) => {
    const item = data.catalog?.find((c) => c._id === "course-" + base.code);
    if (item) prices[base.code] = item.price;
    return {
      ...base,
      name: item?.name || base.name,
      description: item?.description || base.description,
      topics: item?.topics?.length ? item.topics : undefined,
    };
  });
  const now = Date.now();
  const candidates = data.campaigns ? data.campaigns.items : [data.promo];
  const promo = candidates?.find(
    (p) => p?.url && Date.parse(p.start) <= now && now < Date.parse(p.end),
  );
  const hideOffers =
    import.meta.env.PUBLIC_PREVIEW === "1" &&
    import.meta.env.PUBLIC_SHOW_OFFERS !== "1";
  const pack = data.combos;
  const combos = hideOffers
    ? []
    : [
        { code: "A2+B1", amount: pack?.a2b1 },
        { code: "A2+B1+C1", amount: pack?.a2b1c1 },
      ].filter(
        (item) => Number.isSafeInteger(item.amount) && Number(item.amount) > 0,
      );
  return {
    combos,
    driver: data.driver,
    moto: data.moto,
    prices: hideOffers ? {} : prices,
    promo: hideOffers ? undefined : promo,
    courses: catalog,
    contact: info,
    chat: chatFor(info.phone),
    services: data.services?.length
      ? data.services.map((s) => [s.name, s.description])
      : services,
  };
}
