import { describe, expect, test } from '@jest/globals';
import { LogEntity, LogSeverityLevel } from './log.entity';



describe("LogEntity", () => {
    test("should create a LogEntity instance", () => {
        const dataObj = {
            message: "Hola mundo",
            level: LogSeverityLevel.high,
            origin: "log.entity.ts"
        }
        const log = new LogEntity(dataObj);

        expect(log).toBeInstanceOf(LogEntity);
        expect(log.message).toBe(dataObj.message);
        expect(log.level).toBe(dataObj.level);
        expect(log.origin).toBe(dataObj.origin);
        expect(log.createdAt).toBeInstanceOf(Date);
    })
})