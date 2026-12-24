import { spawnSync } from "node:child_process";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/** After the client bundle lands in dist/, render the homepage into index.html. */
function prerenderHomepage(): Plugin {
  let isSsrBuild = false;
  return {
    name: "prerender-homepage",
    apply: "build",
    configResolved(config) {
      isSsrBuild = Boolean(config.build.ssr);
    },
    closeBundle() {
      if (isSsrBuild) return;
      const ssr = spawnSync(
        process.execPath,
        [path.resolve("node_modules/vite/bin/vite.js"), "build", "--ssr", "src/entry-server.tsx", "--outDir", "dist-ssr"],
        { stdio: "inherit" },
      );
      if (ssr.status !== 0) {
        throw new Error("SSR build for prerender failed");
      }
      const prerender = spawnSync(process.execPath, [path.resolve("scripts/prerender.mjs")], { stdio: "inherit" });
      if (prerender.status !== 0) {
        throw new Error("Homepage prerender failed");
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(), prerenderHomepage()].filter(Boolean),
  ssr: {
    noExternal: ["react-router-dom", "react-router", "@remix-run/router"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
