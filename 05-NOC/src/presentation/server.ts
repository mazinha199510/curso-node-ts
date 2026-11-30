import { CheckService } from "../domain/use-cases/checks/check-service";
import { FileSystemDataSource } from "../infrastructure/datasources/file-system.datasource";
import { LogRRepositoryImplementation } from "../infrastructure/repositories/log.repository.implementation";
import { CronService } from "./cron/cron-service";

const fileSystemRepository = new LogRRepositoryImplementation(
    new FileSystemDataSource()
);


export class Server{
    public static start(){
        console.log("server starter...");

        // EMAIL
        




        // CronService.createJob(
        //    '*/5 * * * * *',
        //    () => {
        //        const url = "https://google.com";
        //        new CheckService(
        //            fileSystemRepository,
        //            () => console.log(`${url} is ok`), 
        //            (error) => console.log(error),
        //        ).execute(url);
                // new CheckService().execute("http://localhost:3000");
        //    }
        //);      
        
        // CronService.createJob(
        //     '*/2 * * * * *',
        //     () => {
        //         const date = new Date();
        //         console.log('2 seconds', date);
        //     }
        // );
        
        // CronService.createJob(
        //     '*/3 * * * * *',
        //     () => {
        //         const date = new Date();
        //         console.log('3 seconds', date);
        //     }
        // );
    }
}