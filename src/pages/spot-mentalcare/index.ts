/**
 * スポットメンタルケア LP（/spot-mentalcare/、2026-11-14 追加）
 * 中身は src/lp/spot-mentalcare.html。組み立ては src/lp/spot-render.ts（業種別ページと共通）
 */
import type { APIRoute } from "astro";
import { renderSpot } from "../../lp/spot-render";

export const GET: APIRoute = ({ url }) =>
	new Response(renderSpot(url), {
		headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=600" },
	});
