
export enum LogSeverityLevel{
    low = "low",
    medium = "medium",
    high = "high"
}


export class LogEntity{
    public level: LogSeverityLevel; // ENUM
    public messsage: string;
    public createdAt: Date;

    constructor( message: string, level: LogSeverityLevel ){
        this.messsage = message;
        this.level = level;
        this.createdAt = new Date();
    }

    static fromJson = (json: string): LogEntity => {
        const {message, level, createdAt } = JSON.parse(json);
        const log = new LogEntity(message,level);
        log.createdAt = new Date(createdAt);
        return log;
    }
}