import type { Answer, Question } from "../types";
import { redact } from "./redact";

const CONSENT_TEXT_VERSION = "2026-12-19";

interface LogMetadata {
  requestId: string;
  visitorHash: string;
  cookieHash: string | null;
  country: string | null;
  model: string;
  inputTokens: number | null;
  questionCount: number;
  hasImages: boolean;
  captchaUsed: boolean;
  status: number;
  latencyMs: number | null;
  costUsd: number | null;
  logConsent: boolean;
}

interface LogContent {
  requestId: string;
  state: string;
  questions: Record<string, Question>;
  answers: Record<string, Answer>;
}

export async function writeLog(
  db: D1Database,
  meta: LogMetadata,
  content?: LogContent
): Promise<void> {
  const stmts: D1PreparedStatement[] = [];

  stmts.push(
    db
      .prepare(
        `INSERT INTO request_log
         (request_id, ts, visitor_hash, cookie_hash, country, model,
          input_tokens, questions, has_images, captcha_used, status,
          latency_ms, cost_usd, log_consent)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        meta.requestId,
        new Date().toISOString(),
        meta.visitorHash,
        meta.cookieHash,
        meta.country,
        meta.model,
        meta.inputTokens,
        meta.questionCount,
        meta.hasImages ? 1 : 0,
        meta.captchaUsed ? 1 : 0,
        meta.status,
        meta.latencyMs,
        meta.costUsd,
        meta.logConsent ? 1 : 0
      )
  );

  if (content && meta.logConsent) {
    stmts.push(
      db
        .prepare(
          `INSERT INTO content_log
           (request_id, consent_text_version, state_redacted, questions_json, answers_json)
           VALUES (?, ?, ?, ?, ?)`
        )
        .bind(
          content.requestId,
          CONSENT_TEXT_VERSION,
          redact(content.state),
          JSON.stringify(content.questions),
          JSON.stringify(content.answers)
        )
    );
  }

  await db.batch(stmts);
}

export async function deleteLogByRequestId(
  db: D1Database,
  requestId: string
): Promise<boolean> {
  const result = await db.batch([
    db.prepare("DELETE FROM content_log WHERE request_id = ?").bind(requestId),
    db.prepare("DELETE FROM request_log WHERE request_id = ?").bind(requestId),
  ]);
  const deleted = result[1]?.meta?.changes ?? 0;
  return deleted > 0;
}

export async function purgeExpiredLogs(db: D1Database): Promise<void> {
  const now = new Date();
  const contentCutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
  const metaCutoff = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000).toISOString();

  await db.batch([
    db.prepare("DELETE FROM content_log WHERE request_id IN (SELECT request_id FROM request_log WHERE ts < ?)").bind(contentCutoff),
    db.prepare("DELETE FROM request_log WHERE ts < ?").bind(metaCutoff),
  ]);
}
