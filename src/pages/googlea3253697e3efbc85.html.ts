import type { APIRoute } from "astro";

// Search Console（URL プレフィックス https://remental.co.jp/）の所有権確認ファイル。消さないこと。
// public に置くと Cloudflare が .html を外す 307 を返すため、ここから 200 で返す。
export const GET: APIRoute = () =>
  new Response("google-site-verification: googlea3253697e3efbc85.html", {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
