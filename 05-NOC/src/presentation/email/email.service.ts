import nodemailer from "nodemailer";
import { envs } from "../../config/plugins/envs.plugin";

export interface sendMailOptions{
    to: string | string[];
    subject: string;
    htmlBody: string;
    attachements: Attachement[];
}

export interface Attachement{
    filename: string;
    path: string;
}

export class EmailService{
    private transporter = nodemailer.createTransport({
        service: envs.MAILER_SERVICE,
        auth: {
            user: envs.MAILER_EMAIL,
            pass: envs.MAILER_SECRET_KEY
        }
    });

    constructor(){}

    async sendEmail(options: sendMailOptions): Promise<boolean>{
        const { to, subject, htmlBody, attachements = [] } = options;

        try{
            const sentInformation = await this.transporter.sendMail({
                to: to,
                subject: subject,
                html: htmlBody,
                attachments: attachements,
            });
            return true;
        } catch(error){
            console.log(error);
            return false;

        }
    }

    sendEmailWithFileSystemLogs(to:string | string[]){
        const subject = "Logs del servidor";
        const htmlBody = `<h1>Logs del sistema</h1>
                            <p>Ver los logs del sistema</p>`;
        const attachements: Attachement[] = [
            { filename: "logs-all.log", path: "./logs/logs-all.log" },
            { filename: "logs-high.log", path: "./logs/logs-high.log" },
            { filename: "logs-medium.log", path: "./logs/logs-medium.log" },
        ];

        return this.sendEmail({to, subject, htmlBody, attachements});
    }
}