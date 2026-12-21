import type { DecideRequest, DecideResponse, ApiError, StatusResponse } from "./demo-types";

const API_BASE =
  process.env.NEXT_PUBLIC_DEMO_API_URL ?? "https://api.agileintelligency.com";

async function request<T>(
  path: string,
  init: RequestInit
): Promise<{ data?: T; error?: ApiError; headers?: Headers }> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...init.headers,
      },
    });

    const headers = res.headers;
    const body = await res.json();

    if (!res.ok) {
      return { error: body as ApiError, headers };
    }
    return { data: body as T, headers };
  } catch (err) {
    return {
      error: {
        error: "network_error",
        details: err instanceof Error ? err.message : "Network error",
      },
    };
  }
}

export async function decide(
  req: DecideRequest,
  captchaToken: string | undefined,
  logConsent: boolean,
  visitorId?: string
): Promise<{ data?: DecideResponse; error?: ApiError; requestsBeforeCaptcha?: number }> {
  const headers: Record<string, string> = {};
  if (visitorId) {
    headers["X-Visitor-Id"] = visitorId;
  }

  const { data, error, headers: resHeaders } = await request<DecideResponse>(
    "/api/decide",
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        request: req,
        captchaToken,
        logConsent,
      }),
    }
  );

  const beforeCaptcha = resHeaders?.get("X-Requests-Before-Captcha");

  return {
    data,
    error,
    requestsBeforeCaptcha: beforeCaptcha != null ? parseInt(beforeCaptcha, 10) : undefined,
  };
}

export async function getStatus(visitorId?: string): Promise<StatusResponse | null> {
  const headers: Record<string, string> = {};
  if (visitorId) {
    headers["X-Visitor-Id"] = visitorId;
  }

  const { data } = await request<StatusResponse>("/api/status", {
    method: "GET",
    headers,
  });
  return data ?? null;
}

export async function deleteRequest(requestId: string): Promise<boolean> {
  const { data } = await request<{ deleted: boolean }>("/api/privacy/delete", {
    method: "POST",
    body: JSON.stringify({ requestId }),
  });
  return data?.deleted ?? false;
}
