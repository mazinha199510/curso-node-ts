import { describe, expect, jest, test } from '@jest/globals';
import { Server } from '../presentation/server';

jest.mock("../presentation/server");

describe("Testing App.ts", () => {
    test("should work", async () => {
        await import("../app");
        expect(Server).toHaveBeenCalledTimes(1);
    })
})