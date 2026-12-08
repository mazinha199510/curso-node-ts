import { describe, expect, test } from '@jest/globals';
import { LogDatasource } from './log.datasource.test';
import { LogEntity, LogSeverityLevel } from '../entities/log.entity';


describe("log.dataource.test.ts", () => {

    const newLog = new LogEntity({
        origin: "low.datasource.test.ts",
        message: "test-message",
        level: LogSeverityLevel.low
    });


    class MockLogDataSource implements LogDatasource{
        async saveLog( log: LogEntity ): Promise<void>{
            return;
        }

        async getLogs( severityLevel: LogSeverityLevel ): Promise<LogEntity[]>{
            return [newLog];
        }
    }

    test("should test the abstract class", async () => {
        const mockLogDataSource = new MockLogDataSource();
        expect(mockLogDataSource).toBeInstanceOf(MockLogDataSource);
        expect(mockLogDataSource).toHaveProperty("saveLog");
        expect(mockLogDataSource).toHaveProperty("getLogs");

        expect(typeof mockLogDataSource.saveLog).toBe("function");
        expect(typeof mockLogDataSource.getLogs).toBe("function");

        await mockLogDataSource.saveLog(newLog);
        const logs = await mockLogDataSource.getLogs(LogSeverityLevel.high);
        expect(logs).toHaveLength(1);
        expect(logs[0]).toBeInstanceOf(LogEntity);
    });

})