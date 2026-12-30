/**
 * チェックツール（固定ページの htmlBlock に入っている HTML）まわりの共通処理。2026-12-26 追加。
 * - EMBED_TOOLS: よそのサイトに埋め込める（/business/embed/<slug>/ を出す）ツールの一覧
 * - fixToolHtml: 古い Jicoo のフォームへのボタンを、LINKS の無料相談・資料請求の行き先にする（計測の印も付ける）
 * - toolHtml: 固定ページの本文から htmlBlock の HTML だけを取り出す
 */
import { LINKS } from "../site-config";

export interface EmbedTool {
	/** 埋め込み版の <title> と、提供リンクの文言 */
	title: string;
	/** iframe の最初の高さ（px）。中で高さが変わると、貼った側のスクリプトが合わせる */
	height: number;
}

export const EMBED_TOOLS: Record<string, EmbedTool> = {
	"ninzu-gimu-check": { title: "従業員数別の義務チェック", height: 760 },
	"gimuka-check": { title: "ストレスチェック義務化の準備チェックリスト", height: 900 },
	"rishoku-cost": { title: "離職コスト計算ツール", height: 900 },
	"maturity-check": { title: "メンタルヘルス対策の取り組み度チェック", height: 900 },
	"leave-flow": { title: "休職・復職フローのチェックリスト", height: 900 },
};

/** 埋め込み版で隠す、営業用の案内の枠（ツールごとの CSS クラス） */
export const EMBED_HIDE = [".msos-cta", ".msm-cta", ".mkf-cta", ".mrc-cta", ".mng-cta"];

const OLD = [
	{ id: "TsIogv9EWwor", to: LINKS.diagnosis, target: "tob_contact" },
	{ id: "37kJrBL59zGV", to: LINKS.download, target: "tob_document" },
];

export function fixToolHtml(html: string, slug: string): string {
	let s = html;
	for (const o of OLD) {
		const url = `https://www.jicoo.com/t/remental/f/${o.id}`;
		// <a href="（URL）" target="_blank" rel="noopener"> と書いてあるボタン
		s = s.split(`href="${url}" target="_blank" rel="noopener"`).join(`href="${o.to}" data-cta-target="${o.target}" data-cta-place="tool_${slug}"`);
		// JS の中の 'URL'（var CTA_MAIN = '…' など）
		s = s.split(url).join(o.to);
	}
	// JS で組み立てているボタン（href="'+CTA_MAIN+'" target="_blank" rel="noopener"）
	s = s
		.split(`href="'+CTA_MAIN+'" target="_blank" rel="noopener"`)
		.join(`href="'+CTA_MAIN+'" data-cta-target="tob_contact" data-cta-place="tool_${slug}"`)
		.split(`href="'+CTA_SUB+'" target="_blank" rel="noopener"`)
		.join(`href="'+CTA_SUB+'" data-cta-target="tob_document" data-cta-place="tool_${slug}"`);
	return s;
}

type Block = Record<string, unknown> & { _type?: string };

/** 本文の htmlBlock の HTML をつなげて返す（ツールでないページは空文字） */
export function toolHtml(content: unknown, slug: string): string {
	if (!Array.isArray(content)) return "";
	return (content as Block[])
		.filter((b) => b._type === "htmlBlock" && typeof b.html === "string")
		.map((b) => fixToolHtml(b.html as string, slug))
		.join("\n");
}

/** 固定ページの本文の htmlBlock だけ差し替えたものを返す（表示用） */
export function fixToolBlocks(content: unknown, slug: string): unknown {
	if (!Array.isArray(content)) return content;
	return (content as Block[]).map((b) =>
		b._type === "htmlBlock" && typeof b.html === "string" ? { ...b, html: fixToolHtml(b.html, slug) } : b,
	);
}

/** よそのサイトに貼ってもらうコード */
export function embedSnippet(origin: string, slug: string, tool: EmbedTool): string {
	const src = `${origin}/business/embed/${slug}/`;
	const page = `${origin}/business/${slug}/`;
	return [
		`<iframe src="${src}" title="${tool.title}" data-hkt-embed style="display:block;width:100%;max-width:780px;height:${tool.height}px;border:0;" loading="lazy" allow="clipboard-write"></iframe>`,
		`<p style="margin:6px 0 0;font-size:12px;">提供：<a href="${page}">${tool.title}｜はたらくこころ研究所</a></p>`,
		`<script>window.addEventListener("message",function(e){if(e.origin!=="${origin}"||!e.data||e.data.type!=="hkt-embed-height")return;document.querySelectorAll("iframe[data-hkt-embed]").forEach(function(f){if(f.contentWindow===e.source)f.style.height=e.data.h+"px";});});</script>`,
	].join("\n");
}
