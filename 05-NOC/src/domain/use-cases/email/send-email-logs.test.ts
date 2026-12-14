import { beforeEach, describe, expect, jest, test } from '@jest/globals';
import { SendEmailLogs } from './send-email-logs';
import type { LogRepository } from '../../repository/log.repository';
import { LogEntity } from '../../entities/log.entity';

const mockEmailService = {
    sendEmailWithFileSystemLogs: jest.fn().mockReturnValue(true)
}

const mockLogRepository: LogRepository = {
    saveLog: jest.fn(),
    getLogs: jest.fn()
}

beforeEach(() => {
    jest.clearAllMocks();
})

describe("sendEmaillogs", () => {
    const sendEmailLogs = new SendEmailLogs(
        mockEmailService as any,
        mockLogRepository,
    );
    test("should send email and save logs", async () => {

        const result = await sendEmailLogs.execute("reyesmazariego9@gmail.com");

        expect(result).toBe(true);
        expect(mockEmailService.sendEmailWithFileSystemLogs).toHaveBeenCalledTimes(1);
        expect(mockLogRepository.saveLog).toHaveBeenCalledWith(expect.any(LogEntity));
        expect(mockLogRepository.saveLog).toHaveBeenCalledWith({
            "createdAt": expect.any(Date),
            "level": "high",
            "message": "Log email sent",
            "origin": "send-email-logs.ts",
        });
    });

    test("should log in case of error", async () => {
        mockEmailService.sendEmailWithFileSystemLogs.mockResolvedValue(false);

        const result = await sendEmailLogs.execute("reyesmazariego9@gmail.com");

        expect(result).toBe(false);
        expect(mockEmailService.sendEmailWithFileSystemLogs).toHaveBeenCalledTimes(1);
        expect(mockLogRepository.saveLog).toHaveBeenCalledWith(expect.any(LogEntity));
        expect(mockLogRepository.saveLog).toHaveBeenCalledWith({
            "createdAt": expect.any(Date),
            "level": "high",
            "message": "Error: Email log was not sent",
            "origin": "send-email-logs.ts",
        });
    });
})