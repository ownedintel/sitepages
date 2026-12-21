interface TurnstileResponse {
  success: boolean;
  "error-codes"?: string[];
}

/** Verify a Cloudflare Turnstile token server-side. */
export async function verifyTurnstile(
  token: string,
  ip: string,
  secretKey: string
): Promise<{ ok: boolean; errors?: string[] }> {
  const form = new URLSearchParams();
  form.set("secret", secretKey);
  form.set("response", token);
  form.set("remoteip", ip);

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body: form }
  );

  if (!res.ok) {
    return { ok: false, errors: [`turnstile http ${res.status}`] };
  }

  const data: TurnstileResponse = await res.json();
  return {
    ok: data.success,
    errors: data["error-codes"],
  };
}
