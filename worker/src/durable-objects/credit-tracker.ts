/**
 * Durable Object: singleton credit tracker for the Vercel AI Gateway free tier.
 * Tracks cumulative cost and pauses the demo when the $5 free credit is nearly used.
 */
export class CreditTracker implements DurableObject {
  private state: DurableObjectState;

  private periodStart: string = "";
  private usedUsd: number = 0;
  private pausedUntil: string | null = null;
  private globalHourTimestamps: number[] = [];

  constructor(state: DurableObjectState) {
    this.state = state;
    this.state.blockConcurrencyWhile(async () => {
      this.periodStart =
        (await this.state.storage.get<string>("periodStart")) ?? new Date().toISOString();
      this.usedUsd = (await this.state.storage.get<number>("usedUsd")) ?? 0;
      this.pausedUntil = (await this.state.storage.get<string | null>("pausedUntil")) ?? null;
      this.globalHourTimestamps =
        (await this.state.storage.get<number[]>("globalHour")) ?? [];
    });
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/status") {
      const allowance = parseFloat(url.searchParams.get("allowance") ?? "5");
      const margin = parseFloat(url.searchParams.get("margin") ?? "0.25");
      this.checkPeriodReset();

      return Response.json({
        paused: this.isPaused(allowance, margin),
        resumesAt: this.pausedUntil,
        usedUsd: this.usedUsd,
        allowanceUsd: allowance,
      });
    }

    if (url.pathname === "/check") {
      const allowance = parseFloat(url.searchParams.get("allowance") ?? "5");
      const margin = parseFloat(url.searchParams.get("margin") ?? "0.25");
      const estimatedCost = parseFloat(url.searchParams.get("cost") ?? "0");
      const globalHardLimit = parseInt(url.searchParams.get("globalHard") ?? "300", 10);

      this.checkPeriodReset();

      if (this.isPaused(allowance, margin)) {
        return Response.json({ allowed: false, reason: "paused" });
      }

      if (this.usedUsd + estimatedCost > allowance - margin) {
        return Response.json({ allowed: false, reason: "credit_exhausted" });
      }

      // Global hourly limit
      this.pruneGlobal();
      if (this.globalHourTimestamps.length >= globalHardLimit) {
        return Response.json({ allowed: false, reason: "global_rate_limit" });
      }

      return Response.json({ allowed: true });
    }

    if (url.pathname === "/record") {
      const cost = parseFloat(url.searchParams.get("cost") ?? "0");
      this.usedUsd += cost;
      this.globalHourTimestamps.push(Date.now());
      await this.state.storage.put("usedUsd", this.usedUsd);
      await this.state.storage.put("globalHour", this.globalHourTimestamps);
      return new Response("ok");
    }

    if (url.pathname === "/pause") {
      const days = parseInt(url.searchParams.get("days") ?? "30", 10);
      const resumeDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
      this.pausedUntil = resumeDate.toISOString();
      await this.state.storage.put("pausedUntil", this.pausedUntil);
      return new Response("paused");
    }

    return new Response("not found", { status: 404 });
  }

  private isPaused(allowance: number, margin: number): boolean {
    if (this.pausedUntil && new Date(this.pausedUntil) > new Date()) {
      return true;
    }
    return this.usedUsd >= allowance - margin;
  }

  private checkPeriodReset(): void {
    const start = new Date(this.periodStart);
    const now = new Date();
    const daysSinceStart =
      (now.getTime() - start.getTime()) / (24 * 60 * 60 * 1000);

    if (daysSinceStart >= 30) {
      this.periodStart = now.toISOString();
      this.usedUsd = 0;
      this.pausedUntil = null;
      this.state.storage.put("periodStart", this.periodStart);
      this.state.storage.put("usedUsd", 0);
      this.state.storage.put("pausedUntil", null);
    }
  }

  private pruneGlobal(): void {
    const cutoff = Date.now() - 60 * 60 * 1000;
    this.globalHourTimestamps = this.globalHourTimestamps.filter((t) => t > cutoff);
  }
}
