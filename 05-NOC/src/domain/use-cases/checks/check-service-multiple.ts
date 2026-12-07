import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import { LogRepository } from '../../repository/log.repository';

interface CheckServiceMultipleUseCase{
    execute(url: string): Promise<boolean>;
}

type SuccessCallBack = (() => void) | undefined;
type ErrorCallBack = ((error: string) => void) | undefined;
const path = __filename;

export class CheckServiceMultiple implements CheckServiceMultipleUseCase{

    constructor(
        private readonly logRepository: LogRepository[],
        private readonly successCallback: SuccessCallBack, 
        private readonly errorCallback: ErrorCallBack
    ){}

    private callLogs(log: LogEntity){
        this.logRepository.forEach(logRepository => {
            logRepository.saveLog(log);
        });
    }

    public async execute(url: string): Promise<boolean>{
        try{            
            const req = await fetch(url);
            if(!req.ok){ throw new Error(`Error ok check service ${url}`); }

            // GUARDAR EL LOG
            const log = new LogEntity({message: `Service ${ url } working`, level: LogSeverityLevel.low, origin: path});
            this.callLogs( log );
            this.successCallback && this.successCallback();
            return true;
        } catch(error){
            const errorMessage = `${ url } is not ok. ${ error }`;
            const log = new LogEntity({message: errorMessage, level: LogSeverityLevel.high, origin: path});
            this.callLogs(log);
            this.errorCallback && this.errorCallback(errorMessage);
            return false;
        }
    }
}