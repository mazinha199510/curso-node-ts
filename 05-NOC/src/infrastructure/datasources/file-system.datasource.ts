import fs from "fs";
import type { LogDatasource } from "../../domain/datasorces/log.datasource";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";

export class FileSystemDataSource implements LogDatasource{

    private readonly logPath = "logs/";
    private readonly allLogsPath = "logs/logs-all.log";
    private readonly mediumLogsPath = "logs/logs-medium.log";
    private readonly highLogsPath = "logs/logs-high.log";

    constructor(){
        this.createLogsFiles();
    }

    //VALIDAR QUE LOS ELEMENTOS EXISTAN Y SINO CREARLOS
    private createLogsFiles = () => {
        if(!fs.existsSync(this.logPath)){
            fs.mkdirSync(this.logPath);
        }

        [ this.allLogsPath, this.mediumLogsPath, this.highLogsPath ].forEach(path => {
            if(!fs.existsSync(path)){
                fs.writeFileSync(path, "");
            }
        });
    }

    private getLogsFromFile = (path: string): LogEntity[] => {
        const content = fs.readFileSync(path, 'utf-8');
        if(content === "" ) return [];
        const logs = content.split('\n').map(LogEntity.fromJson);
        return logs;
    }

    async saveLog(log: LogEntity): Promise<void> {
        const logAsJson = `${ JSON.stringify(log) }\n`;
        fs.appendFileSync(this.allLogsPath, logAsJson);
        if( log.level === LogSeverityLevel.low ) return;
        if( log.level === LogSeverityLevel.medium ){
            fs.appendFileSync(this.mediumLogsPath, logAsJson);
        } else{
            fs.appendFileSync(this.highLogsPath, logAsJson);
        }
    }

    async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {
        switch(severityLevel){
            case LogSeverityLevel.low:
                return this.getLogsFromFile(this.allLogsPath);
                break;
            
            case LogSeverityLevel.medium:
                return this.getLogsFromFile(this.mediumLogsPath);
                break;
            
            case LogSeverityLevel.high:
                return this.getLogsFromFile(this.highLogsPath);
                break;

            default:
                throw new Error(`${ severityLevel } not implemented`);
        }
    }

}