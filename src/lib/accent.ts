const escapeHtml = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escape text, then render *word* as <em>word</em> for the italic accent style. */
export function accent(text: string): string {
  return escapeHtml(text).replace(/\*([^*]+)\*/g, "<em>$1</em>");
}
