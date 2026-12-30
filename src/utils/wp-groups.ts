/**
 * WordPress から取り込んだ本文では、枠（グループブロック）が外れて
 * 「段落・リスト・ボタン」が並んでいるだけになっている。
 * 表示するときに決まった並びを見つけて、枠（kGroup）で囲み直す。CMS の中身は変えない。
 *
 * - summary: 「この記事でわかること」の段落 + 続く箇条書き
 * - cta-mid: 「資料ダウンロード」の段落 + 見出しの段落 + ボタン
 * - cta-foot: 段落 + 段落 + Jicoo へのボタン2つ（組織診断・資料）
 *
 * 2026-12-10 から資料請求・無料相談は自前のページ。本文に残っている Jicoo のボタン（組織診断・資料請求）は
 * 表示のときだけ行き先を差し替え、組織診断のボタンと、それを説明する段落（「診断」「設問に答える」を含むもの）は
 * 無料相談の文言に置き換える。CMS の中身は変えない
 *
 * 組織診断はもう案内しない（2026-12-10 Rioto）。本文の地の文・箇条書きにある組織診断の紹介も、表示のときに外す（cleanDiagnosis）
 */
import { LINKS } from "../site-config";

const OLD_FORMS: Record<string, { url: string; text?: string }> = {
	TsIogv9EWwor: { url: LINKS.diagnosis, text: "無料相談を予約する" },
	"37kJrBL59zGV": { url: LINKS.download },
};
const CONSULT_TITLE = "まずは無料相談で、今の状況を整理しませんか";
const CONSULT_TEXT =
	"導入を決めていない段階でも大丈夫です。今の体制と困っていることをうかがい、何から手をつければいいかをご案内します（オンライン・60分）。";

type Block = Record<string, unknown> & { _type?: string; _key?: string };

export interface WpGroupNode {
	_type: "kGroup";
	_key: string;
	variant: "summary" | "cta-mid" | "cta-foot";
	content: Block[];
}

function isParagraph(b: Block | undefined): boolean {
	return !!b && b._type === "block" && (b.style ?? "normal") === "normal" && !b.listItem;
}

function textOf(b: Block | undefined): string {
	const children = (b?.children as Array<{ text?: string }> | undefined) ?? [];
	return children.map((c) => c.text ?? "").join("").trim();
}

function isJicooButtons(b: Block | undefined, count: number): boolean {
	if (!b || b._type !== "buttons") return false;
	const buttons = (b.buttons as Array<{ url?: string }> | undefined) ?? [];
	return buttons.length === count && buttons.every((x) => (x.url ?? "").includes("jicoo.com"));
}

function oldFormId(url: string | undefined): string | null {
	const m = (url ?? "").match(/jicoo\.com\/t\/remental\/f\/([A-Za-z0-9]+)/);
	return m && OLD_FORMS[m[1]] ? m[1] : null;
}

/** Jicoo の古いフォームへのボタンを、自前のページへのボタンにする */
function swapButtons(b: Block): Block {
	if (b._type !== "buttons") return b;
	const buttons = (b.buttons as Array<Record<string, unknown>> | undefined) ?? [];
	if (!buttons.some((x) => oldFormId(x.url as string))) return b;
	return {
		...b,
		buttons: buttons.map((x) => {
			const id = oldFormId(x.url as string);
			if (!id) return x;
			const to = OLD_FORMS[id];
			return { ...x, url: to.url, ...(to.text ? { text: to.text } : {}) };
		}),
	};
}

function withText(b: Block, text: string): Block {
	const first = ((b.children as Array<Record<string, unknown>> | undefined) ?? [])[0] ?? {};
	return { ...b, markDefs: [], children: [{ _type: "span", _key: (first._key as string) ?? `${b._key}-t`, text, marks: [] }] };
}

/** 組織診断を案内していた記事末の枠（段落・段落・ボタン）を、無料相談の文言にする */
function swapCtaFoot(blocks: Block[]): Block[] {
	const [title, text, buttons] = blocks;
	const talksDiagnosis = (x: Block) => /診断|設問に答える/.test(textOf(x));
	if (!talksDiagnosis(title) && !talksDiagnosis(text)) return blocks.map(swapButtons);
	return [withText(title, CONSULT_TITLE), withText(text, CONSULT_TEXT), swapButtons(buttons)];
}

const MENTIONS_DIAGNOSIS = /組織診断|設問に答える/;
const MEASURE_TEXT = "ストレスチェックで、組織の状態と部署ごとの傾向を確かめられます";

/**
 * 組織診断の紹介を外す。
 * - 箇条書き（「組織の状態を測る：設問に答えるだけで…組織診断を無料で…」）は、測る＝ストレスチェックの説明に置き換える
 * - 段落は、組織診断に触れた文を外す。その直後の文が組織診断の続き（「また」で始まらず、相談の話でもない）なら一緒に外す。
 *   「また、」で始まる文の前が外れたら「また、」を取る。全部外れたら段落ごと出さない（null）
 */
function cleanDiagnosis(b: Block): Block | null {
	if (b._type !== "block" || !MENTIONS_DIAGNOSIS.test(textOf(b))) return b;
	const children = (b.children as Array<Record<string, unknown>> | undefined) ?? [];
	if (b.listItem) {
		if (children.length === 2) return { ...b, children: [children[0], { ...children[1], text: `：${MEASURE_TEXT}` }] };
		const label = textOf(b).startsWith("組織の状態を測る") ? "組織の状態を測る：" : "";
		return withText(b, label + MEASURE_TEXT);
	}
	if (children.length !== 1) return b;
	const sentences = textOf(b).match(/[^。]+。?/g) ?? [];
	const kept: string[] = [];
	let dropped = false;
	for (const raw of sentences) {
		let t = raw;
		if (MENTIONS_DIAGNOSIS.test(t)) {
			dropped = true;
			continue;
		}
		if (dropped && !t.startsWith("また") && !t.includes("相談")) continue;
		if (dropped && kept.length === 0) t = t.replace(/^また、/, "");
		else if (dropped) t = t.replace(/^また、/, "");
		dropped = false;
		kept.push(t);
	}
	if (kept.length === 0) return null;
	return withText(b, kept.join(""));
}

export function groupWpBlocks(content: unknown, opts: { keepDiagnosisText?: boolean } = {}): Block[] {
	return groupBlocks(content).flatMap((b) => {
		if (b._type === "kGroup") {
			const g = b as unknown as WpGroupNode;
			const content = g.variant === "cta-foot" ? swapCtaFoot(g.content) : g.content.map(swapButtons);
			return [{ ...g, content } as unknown as Block];
		}
		const swapped = swapButtons(b);
		const cleaned = opts.keepDiagnosisText ? swapped : cleanDiagnosis(swapped);
		return cleaned ? [cleaned] : [];
	});
}

function groupBlocks(content: unknown): Block[] {
	const src = (Array.isArray(content) ? content : []) as Block[];
	const out: Array<Block | WpGroupNode> = [];
	let i = 0;
	while (i < src.length) {
		const b = src[i];

		if (isParagraph(b) && textOf(b) === "この記事でわかること" && src[i + 1]?.listItem) {
			let j = i + 1;
			while (j < src.length && src[j]?.listItem) j++;
			out.push({ _type: "kGroup", _key: `g-${b._key}`, variant: "summary", content: src.slice(i, j) });
			i = j;
			continue;
		}

		if (
			isParagraph(b) &&
			textOf(b) === "資料ダウンロード" &&
			isParagraph(src[i + 1]) &&
			isJicooButtons(src[i + 2], 1)
		) {
			out.push({ _type: "kGroup", _key: `g-${b._key}`, variant: "cta-mid", content: src.slice(i, i + 3) });
			i += 3;
			continue;
		}

		if (isParagraph(b) && isParagraph(src[i + 1]) && isJicooButtons(src[i + 2], 2)) {
			out.push({ _type: "kGroup", _key: `g-${b._key}`, variant: "cta-foot", content: src.slice(i, i + 3) });
			i += 3;
			continue;
		}

		out.push(b);
		i++;
	}
	return out as Block[];
}
