import cronstrue from "cronstrue";
import { CronExpressionParser } from "cron-parser";

export interface CronResult {
  human: string;
  nextRuns: Date[];
  error: string | null;
}

export function explainCron(expr: string, count = 5): CronResult {
  const trimmed = expr.trim();
  if (!trimmed) return { human: "", nextRuns: [], error: null };
  try {
    const human = cronstrue.toString(trimmed, { use24HourTimeFormat: true });
    const it = CronExpressionParser.parse(trimmed);
    const runs: Date[] = [];
    for (let i = 0; i < count; i++) runs.push(it.next().toDate());
    return { human, nextRuns: runs, error: null };
  } catch (e) {
    return { human: "", nextRuns: [], error: e instanceof Error ? e.message : "Invalid cron expression" };
  }
}

export const CRON_PRESETS: { expr: string; label: string }[] = [
  { expr: "* * * * *", label: "Every minute" },
  { expr: "*/5 * * * *", label: "Every 5 minutes" },
  { expr: "0 * * * *", label: "Every hour" },
  { expr: "0 0 * * *", label: "Daily at midnight" },
  { expr: "0 9 * * 1-5", label: "Weekdays 9am" },
  { expr: "0 0 * * 0", label: "Weekly (Sunday)" },
  { expr: "0 0 1 * *", label: "Monthly" },
  { expr: "0 0 1 1 *", label: "Yearly" },
];