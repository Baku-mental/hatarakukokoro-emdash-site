/**
 * スポットメンタルケア 利用申し込み（/spot-mentalcare/apply/、2026-11-15 追加）
 * Rioto 作の HTML（src/lp/spot-mentalcare-apply.html）を返す。送信先（GAS の URL）は corp-config の spotApplyGas から入れる。
 * フォームのページなので検索には出さない（noindex は HTML 側にある）。
 */
import type { APIRoute } from "astro";
import { CORP } from "../../../corp-config";
import page from "../../../lp/spot-mentalcare-apply.html?raw";

export const GET: APIRoute = ({ url }) => {
	const prod = url.hostname === new URL(CORP.origin).hostname;
	const head = [
		`<link rel="canonical" href="${CORP.origin}/spot-mentalcare/apply/">`,
		`<meta name="theme-color" content="#002F57">`,
		`<link rel="icon" href="/favicon.ico" sizes="any">`,
		`<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">`,
		`<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
		prod
			? `<script async src="https://www.googletagmanager.com/gtag/js?id=${CORP.ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${CORP.ga4}');</script>`
			: "",
	]
		.filter(Boolean)
		.join("\n");
	const html = page.replace("</head>", `${head}\n</head>`).replace("__GAS_URL__", CORP.spotApplyGas);
	return new Response(html, {
		headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=600" },
	});
};
