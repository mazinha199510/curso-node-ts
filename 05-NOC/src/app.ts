import "dotenv/config";
import { Server } from "./presentation/server";
import { LogModel, MongoDatabase } from "./data/mongo";
import { envs } from "./config/plugins/envs.plugin";

(async () => {
    await main();
})();

async function main(){
    await MongoDatabase.connect({
        mongoUrl: envs.MONGO_URL,
        dbName: envs.MONGO_DB_NAME
    });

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