import { parseCookies, setCookie as nookieSetCookie, destroyCookie } from "nookies";
import { GetServerSidePropsContext, NextPageContext } from "next";

type CookieContext = GetServerSidePropsContext | NextPageContext | null | undefined;

export const getCookie = (name: string, ctx: CookieContext = null): string | null => {
  const cookies = parseCookies(ctx);
  return cookies[name] ?? null;
};

export const setCookie = (
  name: string,
  value: string,
  ctx: CookieContext = null,
) => {
  nookieSetCookie(ctx, name, value, {
    path: "/",
    sameSite: "lax",
    secure:
      typeof window !== "undefined" && window.location.protocol === "https:",
  });
};

export const removeCookie = (
  name: string, 
  ctx: CookieContext = null, 
) => {
  destroyCookie(ctx, name, { path: "/" });
};
