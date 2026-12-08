import { LogSeverityLevel } from "../domain/entities/log.entity";
import { CheckService } from "../domain/use-cases/checks/check-service";
import { CheckServiceMultiple } from "../domain/use-cases/checks/check-service-multiple";
import { SendEmailLogs } from "../domain/use-cases/email/send-email-logs";
import { FileSystemDataSource } from "../infrastructure/datasources/file-system.datasource";
import { MongoLogDataSource } from "../infrastructure/datasources/mongo-log.datasource";
import { PostgresLogDataSource } from "../infrastructure/datasources/postgres-log.datsource";
import { LogRRepositoryImplementation } from "../infrastructure/repositories/log.repository.implementation";
import { CronService } from "./cron/cron-service";
import { EmailService } from "./email/email.service";

const fslogRepository = new LogRRepositoryImplementation(
    new FileSystemDataSource()
    // new MongoLogDataSource()
    // new PostgresLogDataSource()
);

const mongologRepository = new LogRRepositoryImplementation(
    new MongoLogDataSource()
);

const postgresLogRepository = new LogRRepositoryImplementation(
    new PostgresLogDataSource()
);

const emailServer = new EmailService();


export class Server{
    public static async start(){
        console.log("server starter...");

        // EMAIL
        // const emailService = new EmailService();
        // emailService.sendEmail({
        //     to: "reyesmazariego9@gmail.com",
        //     subject: "Logs de sistema",
        //     htmlBody: `<h2>Logs del sistema NOC</h2>
        //                 <p>Se han generado logs de severidad alta en el sistema</p>
        //                 <p>Ver logs adjuntos</p>`
        // });

        
        // emailServer.sendEmailWithFileSystemLogs(
        //     ["reyesmazariego9@gmail.com", "alexandermazariego9@gmail.com"]
        // );

        // new SendEmailLogs(
        //     emailServer,
        //     fileSystemRepository,
        // ).execute(
        //     ["reyesmazariego9@gmail.com", "alexandermazariego9@gmail.com"]
        // );

        // const logs = await logRepository.getLogs(LogSeverityLevel.low);
        // console.log(logs);


        // CronService.createJob(
        //   '*/5 * * * * *',
        //   () => {
        //       const url = "https://google.com";
        //       new CheckServiceMultiple(
        //           [fslogRepository, mongologRepository, postgresLogRepository],
        //           () => console.log(`${url} is ok`), 
        //           (error) => console.log(error),
        //       ).execute(url);
        //        // new CheckService().execute("http://localhost:3000");
        //   }
        // );      
        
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