import type { LogDatasource } from "../../domain/datasorces/log.datasource";
import type { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";
import type { LogRepository } from "../../domain/repository/log.repository";

export class LogRRepositoryImplementation implements LogRepository{

    constructor( private readonly logDataSource: LogDatasource ){}

    async saveLog(log: LogEntity): Promise<void> {
        return this.logDataSource.saveLog(log);
    }

    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        return this.logDataSource.getLogs(severityLevel);
    }

}