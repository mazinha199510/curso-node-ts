import type { LogDatasource } from "../../domain/datasorces/log.datasource";
import { LogEntity, type LogSeverityLevel } from "../../domain/entities/log.entity";
import { db } from "../../prisma/db";

const severityEnum = {
    low: db.enums.public.SeverityLevel.values[0],
    medium: db.enums.public.SeverityLevel.values[1],
    high: db.enums.public.SeverityLevel.values[2]
}


export class PostgresLogDataSource implements LogDatasource{

    async saveLog(log: LogEntity): Promise<void> {
        const level = severityEnum[log.level];
        const newLog = await db.orm.public.LogModel.create({
            level: level,
            message: log.message,
            origin: log.origin
        });
    }

    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        const level = severityEnum[severityLevel];
        const dbLogs = await db.orm.public.LogModel
                            .select("id", "message", "level")
                            .all();
        return dbLogs.map( dbLog => LogEntity.fromObject(dbLog));
    }

}