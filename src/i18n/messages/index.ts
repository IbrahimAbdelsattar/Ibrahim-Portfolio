import type { Locale } from "../locale";
import { en, type Messages } from "./en";
import { ar } from "./ar";
import { isolateDeep } from "../bidi";

export type { Messages } from "./en";
export { format } from "./en";

export const messages: Record<Locale, Messages> = { en, ar: isolateDeep(ar) };
