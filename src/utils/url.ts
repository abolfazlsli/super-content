/**
 * Returns a URL without a trailing slash while preserving the configured
 * protocol and path.
 */
export const normalizeBaseUrl = (value: string) => value.replace(/\/+$/, "");

/**
 * Only http(s) URLs are valid navigation/resource targets for this app.
 * This prevents backend-provided values from becoming javascript:, data:, or
 * other executable URLs when rendered in an anchor or media element.
 */
export const safeHttpUrl = (value: string | null | undefined, base?: string) => {
  if (!value) return "";

  try {
    const url = new URL(value, base);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : "";
  } catch {
    return "";
  }
};

export const getConfiguredSiteUrl = () => {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return undefined;
    }

    return normalizeBaseUrl(url.toString());
  } catch {
    return undefined;
  }
};

export const getConfiguredApiOrigin = () => {
  const value =
    process.env.NEXT_PUBLIC_API_URL?.trim() ||
    process.env.NEXT_PUBLIC_API?.trim();

  if (!value) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.origin
      : undefined;
  } catch {
    return undefined;
  }
};
