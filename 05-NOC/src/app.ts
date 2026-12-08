import "dotenv/config";
import { Server } from "./presentation/server";
import { LogModel, MongoDatabase } from "./data/mongo";
import { envs } from "./config/plugins/envs.plugin";
import { db } from "./prisma/db";

(async () => {
    await main();
})();

async function main(){
    // await MongoDatabase.connect({
    //    mongoUrl: envs.MONGO_URL,
    //    dbName: envs.MONGO_DB_NAME
    // });

    // const newLog = await db.orm.public.LogModel.create({
    //    level: "HIGH",
    //    message: "Test Message",
    //    origin: "App.ts"
    // });

    // console.log(newLog);

    // const logs = await db.orm.public.LogModel.
    //                     select("id", "message", "level").
    //                     limit(2).
    //                     all();
    
    // console.log(logs);
    
    // CREAR UNA COLECCIÓN = TABLAS, DOCUMENTO = REGISTRO
    // const newLog = await LogModel.create({
    //     message: "test message desde mongo",
    //     origin: "app.ts",
    //     level: 'low'
    // });

    // await newLog.save();
    // console.log(newLog);
    
    // const logs = await LogModel.find();
    // console.log(logs);

    Server.start();
    // console.log(envs);
}