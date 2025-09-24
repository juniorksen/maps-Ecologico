import fs from "fs";
import path from "path";

export async function POST({ request }: { request: Request }) {
  const filePath = path.resolve("src/data/markers.json");
  const body = await request.json();

  fs.writeFileSync(filePath, JSON.stringify(body, null, 2));

  return new Response(
    JSON.stringify({ ok: true, message: "Puntos guardados ✅" }),
    { headers: { "Content-Type": "application/json" } }
  );
}
