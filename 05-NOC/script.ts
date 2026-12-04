import { db } from "./src/prisma/db.js";

async function main() {
    const insertData = await db.orm.public.LogModel.create({
        level: "HIGH",
        origin: "Script.ts",
        message: "Error en la rutina principal"
    });

    console.log({insertData});
    const logs = await db.orm.public.LogModel
        .select("id", "message", "level")
        .limit(2)
        .all();

    console.log({ logs });

    await db.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});