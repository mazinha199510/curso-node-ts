import { beforeEach, describe, expect, jest, test } from '@jest/globals';
import { LogRRepositoryImplementation } from './log.repository.implementation';
import { LogSeverityLevel, type LogEntity } from '../../domain/entities/log.entity';




describe("log.repository.implementation.ts", () => {
    
    const mockLogDatasource = {
        saveLog: jest.fn(),
        getLogs: jest.fn()
    }
    const logRepository = new LogRRepositoryImplementation(mockLogDatasource);
    
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("saveLog should call the datasource with arguments", async () => {
        const log = { level: LogSeverityLevel.high, message: "hola"} as LogEntity;
        await logRepository.saveLog(log);
        expect(mockLogDatasource.saveLog).toHaveBeenCalledWith(log);
    });

    test("getLogs  should call the datasource with arguments", async () => {

        await logRepository.getLogs(LogSeverityLevel.low);
        expect(mockLogDatasource.getLogs).toHaveBeenCalledWith(LogSeverityLevel.low);
    });
})