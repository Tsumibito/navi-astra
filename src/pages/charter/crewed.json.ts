import { readFileSync, readdirSync } from "node:fs";
interface Entry {
  card: {
    id: string;
    model: string;
    name: string;
    year: number;
    marina: string;
    cover: string;
    cabins: number;
    berths: number;
    type: string;
  };
  info: { product?: string };
}
// Published catalogue fields only. These boats have no verified weekly quote.
export function GET() {
  const dir = "public/charter/fleet/profiles/";
  const crewed = readdirSync(dir).flatMap((file) => {
    const entries: Record<string, Entry> = JSON.parse(
      readFileSync(dir + file, "utf8"),
    );
    return Object.values(entries)
      .filter(({ info }) => info.product === "Crewed")
      .map(({ card }) => {
        const { id, model, name, year, marina, cover, cabins, berths, type } =
          card;
        return { id, model, name, year, marina, cover, cabins, berths, type };
      });
  });
  return Response.json(crewed);
}
