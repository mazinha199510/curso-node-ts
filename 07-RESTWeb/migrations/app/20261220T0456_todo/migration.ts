#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/046be34ed942e1088ea3ea15064fc8369e07da731cb1d674991d587e10cbf95f/contract';
import endContract from '../../snapshots/046be34ed942e1088ea3ea15064fc8369e07da731cb1d674991d587e10cbf95f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'tdo',
        columns: [
          col('completedAt', 'timestamptz(3)', {
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('text', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
