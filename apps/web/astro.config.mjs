const offline = process.env.OFFLINE_PREVIEW === "1";
const server = process.env.CLOUDFLARE_BUILD === "1";
export default {
  site: "https://condusmart.com",
  output: server ? "server" : "static",
  session: false,
  adapter: server
    ? (await import("@astrojs/cloudflare")).default({
        imageService: "passthrough",
      })
    : undefined,
  vite: {
    plugins: offline ? [] : [(await import("@tailwindcss/vite")).default()],
  },
};
