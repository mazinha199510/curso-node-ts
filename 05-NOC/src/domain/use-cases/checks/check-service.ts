import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import type { LogRepository } from "../../repository/log.repository";

interface CheckServiceUseCase{
    execute(url: string): Promise<boolean>;
}

type SuccessCallBack = (() => void) | undefined;
type ErrorCallBack = ((error: string) => void) | undefined;
const path = __filename;

export class CheckService implements CheckServiceUseCase{

    constructor(
        private readonly logRepository: LogRepository,
        private readonly successCallback: SuccessCallBack, 
        private readonly errorCallback: ErrorCallBack
    ){}

    public async execute(url: string): Promise<boolean>{
        try{            
            const req = await fetch(url);
            if(!req.ok){ throw new Error(`Error ok check service ${url}`); }

            // GUARDAR EL LOG
            const log = new LogEntity({message: `Service ${ url } working`, level: LogSeverityLevel.low, origin: path});
            this.logRepository.saveLog( log );
            this.successCallback && this.successCallback();
            return true;
        } catch(error){
            const errorMessage = `${ url } is not ok. ${ error }`;
            const log = new LogEntity({message: errorMessage, level: LogSeverityLevel.high, origin: path});
            this.logRepository.saveLog(log);
            this.errorCallback && this.errorCallback(errorMessage);
            return false;
        }
    }
}