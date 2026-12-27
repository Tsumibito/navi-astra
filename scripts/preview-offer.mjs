import { resolveChoice } from "./offer-choice.mjs";
// Local preview intentionally has no mail credentials or outbound delivery.
import { preview } from "vite";
import { crewed } from "../src/data/charter/crewed-demo.ts";
import { prepareOffer } from "./charter-offer.mjs";
const port = Number(process.argv[2] || 4378);
let busy = false;
await preview({
  configFile: false,
  publicDir: false,
  preview: { host: "127.0.0.1", port, strictPort: true, cors: false },
  appType: "mpa",
  plugins: [
    {
      name: "local-offer",
      configurePreviewServer(server) {
        for (const path of ["charter-offer", "charter-choice", "yacht-order"])
          server.middlewares.use("/api/" + path, async (req, res) => {
            res.setHeader("Cache-Control", "no-store");
            if (
              req.method !== "POST" ||
              req.headers.origin !== "http://127.0.0.1:" + port ||
              req.headers["content-type"] !== "application/json"
            ) {
              res.writeHead(403).end();
              return;
            }
            if (busy) {
              res.writeHead(429).end();
              return;
            }
            busy = true;
            try {
              let body = "";
              req.setEncoding("utf8");
              for await (const part of req) {
                body += part;
                if (body.length > 4096) throw Error("Payload too large");
              }
              if (path === "charter-choice") {
                const { action, options } = JSON.parse(body);
                const value = resolveChoice(
                  (req.headers.authorization || "").replace(/^Bearer /, ""),
                  action,
                  options,
                );
                res
                  .writeHead(200, { "Content-Type": "application/json" })
                  .end(JSON.stringify(value));
                return;
              }
              if (path === "yacht-order") {
                const { order } = await import("./direct-order.mjs");
                const value = await order(
                  JSON.parse(body),
                  "http://127.0.0.1:" + port,
                );
                res
                  .writeHead(200, { "Content-Type": "application/json" })
                  .end(JSON.stringify(value));
                return;
              }
              const { pdf } = await prepareOffer(
                JSON.parse(body),
                crewed,
                null,
                "http://127.0.0.1:" + port,
              );
              res
                .writeHead(200, {
                  "Content-Type": "application/pdf",
                  "X-Delivery": "preview",
                })
                .end(pdf);
            } catch {
              res.writeHead(422).end();
            } finally {
              busy = false;
            }
          });
      },
    },
  ],
});
