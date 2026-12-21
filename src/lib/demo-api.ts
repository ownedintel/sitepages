import type { DecideRequest, DecideResponse, ApiError } from "./demo-types";

const API_BASE =
  process.env.NEXT_PUBLIC_DEMO_API_URL ?? "https://api.agileintelligency.com";

export async function decide(
  req: DecideRequest
): Promise<{ data?: DecideResponse; error?: ApiError }> {
  try {
    const res = await fetch(`${API_BASE}/api/decide`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    });

    const body = await res.json();

    if (!res.ok) {
      return { error: body as ApiError };
    }
    return { data: body as DecideResponse };
  } catch (err) {
    return {
      error: {
        error: "network_error",
        details: err instanceof Error ? err.message : "Network error",
      },
    };
  }
}
