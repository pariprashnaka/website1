import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";

// Single locale: don't await requestLocale (it reads request headers and forces every page to render dynamically).
export default getRequestConfig(async () => {
  const locale = routing.defaultLocale;
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
