import "server-only";
import { cookies, headers } from "next/headers";
import { COOKIE, isLocale, makeT, dirOf, type Locale } from "./shared";

export async function getLocale(): Promise<Locale> {
  const c = (await cookies()).get(COOKIE)?.value;
  if (isLocale(c)) return c;
  const al = (await headers()).get("accept-language") ?? "";
  return /^en/i.test(al) && !/ar/i.test(al.split(",")[0]) ? "en" : "ar";
}

export async function getT() {
  const locale = await getLocale();
  return { locale, t: makeT(locale), dir: dirOf(locale) };
}
