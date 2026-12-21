import type { Locale } from "../locale";
import { en, type Messages } from "./en";

export type { Messages } from "./en";
export { format } from "./en";

export const messages: Record<Locale, Messages> = { en, ar: en };
