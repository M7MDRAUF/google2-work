import 'dotenv/config';
import { openDatabase } from './db/database';
import { runLeasedDiscovery } from './services/scheduler';
import type { RunMode, RunTriggerType } from '../core/types';

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0] ?? 'health';
  const dbPath = process.env.DATABASE_PATH || 'data/job_discovery.db';
  const db = openDatabase(dbPath);

  try {
    if (cmd === 'migrate') {
      const count = db.prepare('SELECT COUNT(*) AS c FROM sources').get() as { c: number };
      console.log(JSON.stringify({ ok: true, command: 'migrate', seededSources: count.c }));
      return;
    }

    if (cmd === 'run') {
      const modeArg = args.find((a) => a.startsWith('--mode='))?.split('=')[1];
      const triggerArg = args.find((a) => a.startsWith('--trigger='))?.split('=')[1];
      const mode: RunMode = modeArg === 'live' ? 'live' : 'test';
      const triggerType: RunTriggerType =
        triggerArg === 'scheduled' || triggerArg === 'activation_baseline' ? triggerArg : 'manual';

      const result = await runLeasedDiscovery(db, {
        triggerType,
        mode,
        forceWhenPaused: triggerType === 'manual',
      });
      console.log(JSON.stringify(result, null, 2));
      return;
    }

    if (cmd === 'health') {
      const activation = db.prepare('SELECT * FROM activation_state WHERE id = ?').get('default');
      const lastRun = db
        .prepare(
          'SELECT id, trigger_type, status, started_at, completed_at FROM crawl_runs ORDER BY started_at DESC LIMIT 1',
        )
        .get();
      console.log(JSON.stringify({ ok: true, activation, lastRun }, null, 2));
      return;
    }

    console.error(`Unknown command: ${cmd}`);
    process.exitCode = 1;
  } finally {
    db.close();
  }
}

void main();
