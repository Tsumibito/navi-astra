// Dev only. Render the two Studio templates without queueing or persisting lead data.
import {pathToFileURL} from "node:url";
import {stat} from "node:fs/promises";
import {resolve} from "node:path";
export function previewYachtMail(studio = "../navi-content") {
  return {
    name: "preview-yacht-mail",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/api/preview-yacht-mail", async (req,res)=>{
        res.setHeader("Cache-Control","no-store");
        if (req.method !== "POST" || !/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(req.headers.origin || "") ||
            req.headers.origin !== "http://"+req.headers.host || req.headers["content-type"] !== "application/json")
          return res.writeHead(403).end();
        try {
          const template = pathToFileURL(resolve(studio,"brevo.ts"));
          template.searchParams.set("version", String((await stat(template)).mtimeMs));
          const {leadMail} = await import(template.href);
          req.setEncoding("utf8");
          let body="";
          for await (const chunk of req) {
            body+=chunk;
            if(body.length>20000) return res.writeHead(413).end();
          }
          const lead=JSON.parse(body);
          const data={...lead, charter:lead.context};
          const letters=["customer","manager"].map(step=>({
            label:step==="customer"?"Письмо клиенту":"Уведомление менеджеру",
            text:leadMail(data,step).textContent
          }));
          res.writeHead(200,{"Content-Type":"application/json"}).end(JSON.stringify({letters}));
        } catch {res.writeHead(422).end()}
      });
    }
  };
}
