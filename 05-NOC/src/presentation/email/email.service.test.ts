import { describe, expect, jest, test } from '@jest/globals';
import { EmailService, type sendMailOptions } from './email.service';
import nodemailer from 'nodemailer';




describe("emailService", () => {


    const mockSendMail = jest.fn();
    
    //MOCK AL CREATE TRANSPORT
    nodemailer.createTransport = jest.fn().mockReturnValue({
        sendMail: mockSendMail
    })
    
    
    test("should send email", async () => {
        const emailService = new EmailService();
        const options: sendMailOptions = {
            to: "reyesmazariego9@gmail.com",
            subject: "test",
            htmlBody: "<h1>prueba</h1>"
        };


        const emailSent = await emailService.sendEmail(options);
        expect(mockSendMail).toHaveBeenCalledWith({
            "attachments": expect.any(Array),
            "html": "<h1>prueba</h1>",
            "subject": "test",
            "to": "reyesmazariego9@gmail.com"
        });
        // expect(emailSent).toBe(true);

    });

    test("should send email with attachements", async() => {
        const emailService = new EmailService();
        await emailService.sendEmailWithFileSystemLogs("reyesmazariego9@gmail.com");
        expect(mockSendMail).toHaveBeenCalledWith({
            attachments: expect.arrayContaining([
                { filename: "logs-all.log", path: "./logs/logs-all.log" },
                { filename: "logs-high.log", path: "./logs/logs-high.log" },
                { filename: "logs-medium.log", path: "./logs/logs-medium.log" },
            ]),
            html: expect.any(String),
           subject: "Logs del servidor",
           to: "reyesmazariego9@gmail.com",

        })
    });
});