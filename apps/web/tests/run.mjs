import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

function run(args, mode = "local") {
  const env = {
    ...process.env,
    CLOUDFLARE_BUILD: "0",
    ASTRO_TELEMETRY_DISABLED: "1",
  };
  env.PUBLIC_PREVIEW = mode === "local" ? "1" : "0";
  env.PUBLIC_GA4_ID = "G-TEST123";
  env.PUBLIC_ADS_WHATSAPP = "AW-123/test";
  env.PUBLIC_GOOGLE_SITE_VERIFICATION = "verify-test";
  if (mode === "local") env.PUBLIC_SANITY_PROJECT_ID = "";
  else {
    delete env.PUBLIC_SANITY_PROJECT_ID;
    delete env.PUBLIC_SANITY_DATASET;
  }
  execFileSync(process.execPath, args, {
    cwd: fileURLToPath(new URL("../", import.meta.url)),
    stdio: "inherit",
    env,
  });
}
const cli = new URL(
  "./bin/astro.mjs",
  import.meta.resolve("astro/package.json"),
);
const build = [fileURLToPath(cli), "build"];
run([...build, "--outDir", ".astro/test-local"]);
run(["tests/site.mjs", ".astro/test-local"]);
run(
  [
    "--import",
    "./tests/sanity-mock.mjs",
    ...build,
    "--outDir",
    ".astro/test-mock",
  ],
  "mock",
);
run(["tests/site.mjs", ".astro/test-mock", "--mock"]);
