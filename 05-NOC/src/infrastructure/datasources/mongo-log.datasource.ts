import { LogModel } from "../../data/mongo";
import type { LogDatasource } from "../../domain/datasorces/log.datasource";
import { LogEntity, type LogSeverityLevel } from "../../domain/entities/log.entity";

export class MongoLogDataSource implements LogDatasource{
    async saveLog(log: LogEntity): Promise<void> {
        const newLog = await LogModel.create(log);
        // await newLog.save();
        console.log("Mongo log created:", newLog.id);
    }

    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        
        const logs = await LogModel.find({
            level: severityLevel
        });
        return logs.map( mongoLog => LogEntity.fromObject(mongoLog) );
    }

}