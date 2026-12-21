/**
 * Durable Object: per-visitor rate-limit counter.
 * Stores timestamps of successful requests in the last 60 minutes.
 */
export class RateLimiter implements DurableObject {
  private timestamps: number[] = [];
  private state: DurableObjectState;

  constructor(state: DurableObjectState) {
    this.state = state;
    this.state.blockConcurrencyWhile(async () => {
      this.timestamps = (await this.state.storage.get<number[]>("ts")) ?? [];
    });
  }

  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/check") {
      const params = url.searchParams;
      const freeLimit = parseInt(params.get("free") ?? "2", 10);
      const hardLimit = parseInt(params.get("hard") ?? "30", 10);

      this.prune();

      const count = this.timestamps.length;
      const captchaRequired = count >= freeLimit;
      const allowed = count < hardLimit;
      const requestsBeforeCaptcha = Math.max(0, freeLimit - count);

      return Response.json({
        allowed,
        captchaRequired,
        requestsInWindow: count,
        requestsBeforeCaptcha,
      });
    }

    if (url.pathname === "/record") {
      this.prune();
      this.timestamps.push(Date.now());
      await this.state.storage.put("ts", this.timestamps);
      return new Response("ok");
    }

    return new Response("not found", { status: 404 });
  }

  /** Drop timestamps older than 60 minutes. */
  private prune(): void {
    const cutoff = Date.now() - 60 * 60 * 1000;
    this.timestamps = this.timestamps.filter((t) => t > cutoff);
  }
}
