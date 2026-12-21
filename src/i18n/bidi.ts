/**
 * Mixed Arabic/English text handling.
 *
 * In a right-to-left paragraph the Unicode bidi algorithm reorders neutral
 * characters (spaces, commas, slashes, plus signs, brackets) that sit next to
 * English words. That is what turns "Python، SQL" into "SQL، Python",
 * "C++" into "++C" and "3.5 / 4.0" into "4.0 / 3.5".
 *
 * The fix is to isolate every Latin run (an English term, a version, a number
 * with its unit) with Unicode isolates: LEFT-TO-RIGHT ISOLATE (U+2066) before
 * the run and POP DIRECTIONAL ISOLATE (U+2069) after it. Each run then keeps
 * its own left-to-right order and behaves as a single neutral unit inside the
 * Arabic sentence, so the sentence order stays right to left. The characters
 * are invisible and work in plain strings, including titles and aria labels.
 */

export const LRI = "\u2066";
export const PDI = "\u2069";

const ARABIC = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LATIN = /[A-Za-z0-9]/;

// One "word" of a Latin run: letters and digits plus the punctuation that
// lives inside technical names (Node.js, C++, C#, CI/CD, R², 94%, e-mail).
const WORD = String.raw`[A-Za-z0-9@#][A-Za-z0-9@#.+_'’%/²³-]*[A-Za-z0-9+#%²³]|[A-Za-z0-9]`;
// Code-like calls such as get_dummies(drop_first=True) stay in one piece.
const CALL = String.raw`[A-Za-z_][\w.]*\([^()\u0600-\u06FF]*\)`;
// Words joined by a space or a short connector (" / ", " & ", " – ") form one run.
const JOIN = String.raw`(?: ?[/&+×–-] ?| )`;
const RUN = new RegExp(String.raw`\{\w+\}|(?:${CALL}|${WORD})(?:${JOIN}(?:${CALL}|${WORD}))*`, "g");

/** Wraps every Latin run of an Arabic string in an isolate. Idempotent. */
export const isolateLatin = (text: string): string => {
  if (!text || text.includes(LRI) || !LATIN.test(text)) return text;
  // Text with no Arabic at all (a product name, "Data Scientist | ML Engineer")
  // is isolated as a whole so its internal punctuation stays in place.
  if (!ARABIC.test(text)) return `${LRI}${text}${PDI}`;
  return text.replace(RUN, (run) => (run.startsWith("{") ? run : `${LRI}${run}${PDI}`));
};

/** Removes isolates, for comparisons and text that must stay machine-readable. */
export const stripIsolates = (text: string): string => text.replace(/[\u2066-\u2069]/g, "");

/**
 * Applies isolateLatin to every string value of a plain object or array.
 * Object keys are left untouched, and so are the keys listed in `skipKeys`
 * (for values such as URLs and e-mail addresses that are used as links).
 */
export const isolateDeep = <T,>(value: T, skipKeys: readonly string[] = []): T => {
  if (typeof value === "string") return isolateLatin(value) as T;
  if (Array.isArray(value)) return value.map((item) => isolateDeep(item, skipKeys)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, skipKeys.includes(key) ? item : isolateDeep(item, skipKeys)]),
    ) as T;
  }
  return value;
};
