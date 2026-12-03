// Bundles scripts/prerender.tsx (TypeScript + JSX from src/) and runs it with Node.
const path = require("path");
const { buildSync } = require("esbuild");
const dotenv = require("dotenv");

// Same precedence as `react-scripts build`; variables set by the host win.
for (const file of [".env.production.local", ".env.local", ".env.production", ".env"]) {
  dotenv.config({ path: file, quiet: true });
}
process.env.NODE_ENV = "production";

const outfile = path.resolve("node_modules/.cache/prerender/index.js");
buildSync({
  entryPoints: ["scripts/prerender.tsx"],
  outfile,
  bundle: true,
  platform: "node",
  format: "cjs",
  packages: "external",
  jsx: "automatic",
  loader: { ".css": "empty" },
  logLevel: "warning",
});
require(outfile);
