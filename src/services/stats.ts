import { getApiJson } from "@/lib/api-server";

export type DailyStatsView = {
  date: string;
  uniqueVisitors: number;
  examsCompleted: number;
};

export async function recordVisitAndReadDailyStats(ip: string): Promise<DailyStatsView> {
  const payload = await getApiJson<DailyStatsView>("/api/v1/stats/daily", {
    headers: { "x-forwarded-for": ip },
  });
  if (!payload) {
    throw new Error("Daily stats unavailable");
  }
  return payload;
}
