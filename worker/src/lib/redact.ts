/** Replace common PII patterns with placeholders before storing content. */
export function redact(text: string): string {
  return text
    // Email addresses
    .replace(
      /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g,
      "[EMAIL]"
    )
    // Phone numbers (various formats)
    .replace(
      /(?:\+?\d{1,3}[\s\-.]?)?\(?\d{2,4}\)?[\s\-.]?\d{3,4}[\s\-.]?\d{3,4}/g,
      "[PHONE]"
    )
    // Credit card numbers (13-19 digits, with optional separators)
    .replace(
      /\b\d{4}[\s\-]?\d{4}[\s\-]?\d{4}[\s\-]?\d{1,7}\b/g,
      "[CARD]"
    )
    // IBANs (2 letters + 2 digits + up to 30 alphanumeric)
    .replace(
      /\b[A-Z]{2}\d{2}[\s]?[\dA-Z]{4}[\s]?[\dA-Z]{4}[\s]?[\dA-Z]{4}[\s]?[\dA-Z]{0,18}\b/g,
      "[IBAN]"
    )
    // SSN-like (US)
    .replace(/\b\d{3}-\d{2}-\d{4}\b/g, "[GOV_ID]")
    // IPv4
    .replace(
      /\b(?:\d{1,3}\.){3}\d{1,3}\b/g,
      "[IP]"
    )
    // IPv6 (simplified)
    .replace(
      /\b(?:[0-9a-fA-F]{1,4}:){2,7}[0-9a-fA-F]{1,4}\b/g,
      "[IP]"
    );
}
