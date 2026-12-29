import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware((context, next) => {
  if (context.url.hostname !== "www.condusmart.com") return next();
  const target = new URL(context.url);
  target.hostname = "condusmart.com";
  target.protocol = "https:";
  return context.redirect(target.href, 301);
});
