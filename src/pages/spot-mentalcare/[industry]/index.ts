/**
 * スポットメンタルケアの業種別 LP（/spot-mentalcare/talent/ など、2026-11-27 追加）
 * 業種の中身は src/lp/spot-render.ts の INDUSTRIES。知らない業種は 404
 */
import type { APIRoute } from "astro";
import { INDUSTRIES, renderSpot } from "../../../lp/spot-render";

export const GET: APIRoute = ({ url, params, redirect, rewrite }) => {
	const ind = INDUSTRIES.find((i) => i.slug === params.industry);
	if (!ind) return rewrite("/404");
	if (!url.pathname.endsWith("/")) return redirect(`/spot-mentalcare/${ind.slug}/`, 301);
	return new Response(renderSpot(url, ind), {
		headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=600" },
	});
};
