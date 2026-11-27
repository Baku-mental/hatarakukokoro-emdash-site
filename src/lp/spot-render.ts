/**
 * スポットメンタルケア LP の組み立て（2026-11-27）
 * 元の LP（spot-mentalcare.html）をそのまま使い、業種別ページ（/spot-mentalcare/<slug>/）は
 * 見出し・お悩み・業種ごとの使い方・CTA の ref だけを差し替える。業種の中身は INDUSTRIES を直す。
 */
import { CORP } from "../corp-config";
import lp from "./spot-mentalcare.html?raw";

export interface Industry {
	slug: string;
	/** 一覧やリンクに出す呼び名 */
	label: string;
	title: string;
	description: string;
	h1: [string, string, string];
	lead: string[];
	problems: [string, string, string, string];
	close: string;
	how: { title: string; lead: string; items: Array<[string, string]> };
	final: string;
}

export const INDUSTRIES: Industry[] = [
	{
		slug: "talent",
		label: "芸能・ライバー事務所",
		title: "芸能・ライバー事務所のタレントのメンタルケア｜スポットメンタルケア",
		description:
			"所属タレント・ライバーのこころのケアを、1名から事務所の負担で。公認心理師のオンラインカウンセリングで、マネージャーに話しにくい悩みの受け皿をつくれます。今なら導入費用0円。",
		h1: ["人前に立つ人ほど、", "弱音を吐く場所が<span class=\"mark\">ない</span>", "タレントのメンタルケア"],
		lead: [
			"所属タレント・ライバーを1名から指定して、",
			"公認心理師のオンラインカウンセリングを",
			"事務所の負担で届けられます。",
			"マネージャーには話しにくい悩みの受け皿に。",
		],
		problems: [
			"配信や活動のあと、<br>元気がない様子が続いている",
			"心ない書き込みに、<br>落ち込んでいるように見える",
			"マネージャーには<br>本音を話しにくそう",
			"辞める・休止する前に、<br>できることをしたい",
		],
		close: "所属全員に同じケアが必要なわけではない。でも、<strong>この人には「今」必要。</strong><br>スポットメンタルケアは、そんな場面のためのサービスです。",
		how: {
			title: "芸能・ライバー事務所での使い方",
			lead: "事務所とタレントの間に、利害関係のない専門家を置くことができます。",
			items: [
				["事務所に知られずに話せる", "公認心理師には守秘義務があり、相談内容が事務所に共有されることはありません。だからこそ本音を話せます。"],
				["活動の時間に合わせて相談", "オンラインなので、配信や撮影の合間、夜の時間帯など、本人の都合に合わせて相談できます。"],
				["最初の数ヶ月だけ事務所負担も", "デビュー直後や活動の節目だけ事務所が負担し、その後は本人の希望で個人利用に切り替えられます。"],
			],
		},
		final: "まずは、気になっている<br>「あのタレント」のことから。",
	},
	{
		slug: "kaigo",
		label: "介護・福祉事業所",
		title: "介護・福祉職員のメンタルケア｜1名から使えるスポットメンタルケア",
		description:
			"介護・福祉の現場で、支える側の職員のこころを1名から支えるサービス。公認心理師のオンラインカウンセリングを事業所の負担で届けられます。今なら導入費用0円。",
		h1: ["支える人にも、", "<span class=\"mark\">支え</span>が要る", "介護職員のメンタルケア"],
		lead: [
			"気になる職員を1名から指定して、",
			"公認心理師のオンラインカウンセリングを",
			"事業所・法人の負担で届けられます。",
			"全職員向けの制度の前に、まずこの人から。",
		],
		problems: [
			"責任感の強いリーダーが、<br>ひとりで抱え込んでいる",
			"利用者さんやご家族との関わりで、<br>疲れがたまっている職員がいる",
			"人手が足りず、<br>休ませてあげられない",
			"辞めてしまう前に、<br>早めに手を打ちたい",
		],
		close: "全職員に同じケアが必要なわけではない。でも、<strong>この人には「今」必要。</strong><br>スポットメンタルケアは、そんな場面のためのサービスです。",
		how: {
			title: "介護・福祉事業所での使い方",
			lead: "人を支える仕事を続けるための、職員自身の相談先をつくれます。",
			items: [
				["シフトの合間に相談", "オンラインなので、夜勤明けや休みの日など、本人の都合に合わせて自宅から相談できます。"],
				["職場の人には話しにくいことも", "公認心理師には守秘義務があり、相談内容が事業所に共有されることはありません。"],
				["リーダーから少人数で", "複数拠点でも、まずはリーダーや管理者など数名から始められます。会社負担のまま継続することもできます。"],
			],
		},
		final: "まずは、気になっている<br>「あの職員」のことから。",
	},
	{
		slug: "startup",
		label: "IT企業・スタートアップ",
		title: "IT企業・スタートアップのメンタルケア｜1名から使えるスポットメンタルケア",
		description:
			"少人数の会社で、キーパーソンのこころを1名から支えるサービス。全社制度をつくる前に、公認心理師のオンラインカウンセリングを会社の負担で届けられます。今なら導入費用0円。",
		h1: ["ひとりの不調が、", "事業に<span class=\"mark\">直結する</span>から", "IT企業のメンタルケア"],
		lead: [
			"気になるメンバーを1名から指定して、",
			"公認心理師のオンラインカウンセリングを",
			"会社の負担で届けられます。",
			"人事制度が整う前から始められます。",
		],
		problems: [
			"リリース前で、<br>開発リーダーに負荷が集中している",
			"リモートで、<br>メンバーの様子が見えにくい",
			"人事の担当者がいなくて、<br>相談先を用意できていない",
			"キーパーソンが辞める前に、<br>できることをしたい",
		],
		close: "全社の制度はまだ大きすぎる。でも、<strong>この人には「今」必要。</strong><br>スポットメンタルケアは、そんな場面のためのサービスです。",
		how: {
			title: "IT企業・スタートアップでの使い方",
			lead: "全社の福利厚生をつくる前に、必要な人から小さく始められます。",
			items: [
				["人事がいなくても始められる", "対象の方をお知らせいただくだけで、ご本人への案内は私たちが行います。最短1日で始められます。"],
				["リモートでも使いやすい", "相談はすべてオンライン。場所を問わず、本人の空いた時間に相談できます。"],
				["あとから全社導入へ", "人数が増えたら、全社向けの Kimochi for Business に切り替えることもできます。"],
			],
		},
		final: "まずは、気になっている<br>「あのメンバー」のことから。",
	},
];

const HERO_H1 =
	'<h1><span class="ln">全社導入の前に、</span><br><span class="ln">まず<span class="mark">「この人」</span>を支える</span><br><span class="ln">スポットメンタルケア</span></h1>';
const HERO_LEAD_RE = /<p class="hero__lead">[\s\S]*?<\/p>/;
const PROBLEM_P = [
	"<p>最近、あるメンバーの<br>様子が気になっている</p>",
	"<p>本人から「少ししんどい」と<br>打ち明けられた</p>",
	"<p>辞めそうなメンバーに、<br>早めに手を打ちたい</p>",
	"<p>全社向けのサービスは、<br>まだ大きすぎる</p>",
];
const CLOSE_RE = /<p class="problems__close">[\s\S]*?<\/p>/;
const ABOUT_MARK = '<!-- ===== About counseling ===== -->';
const FINAL_H2 = "<h2>まずは、気になっている<br>「あの人」のことから。</h2>";
const FOOTER_MARK = "<!-- ===== Footer ===== -->";

function swap(html: string, from: string | RegExp, to: string): string {
	const out = html.replace(from, to);
	if (out === html) throw new Error(`spot LP: 差し替え先が見つかりません: ${String(from).slice(0, 60)}`);
	return out;
}

/** 業種別ページへの案内（どのページにも、自分以外を並べる） */
function industryNav(current?: string): string {
	const links = [
		...(current ? [`<a href="/spot-mentalcare/">スポットメンタルケアのトップ</a>`] : []),
		...INDUSTRIES.filter((i) => i.slug !== current).map((i) => `<a href="/spot-mentalcare/${i.slug}/">${i.label}の方へ</a>`),
	];
	return `<section class="section section--off" aria-label="業種別のご案内" style="padding:48px 0"><div class="container" style="text-align:center"><p style="font-weight:700;margin-bottom:12px">業種別のご案内</p><p style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px 24px">${links.join("")}</p></div></section>\n`;
}

function headExtras(url: URL, page: string, title: string, description: string): string {
	const prod = url.hostname === new URL(CORP.origin).hostname;
	const jsonld = {
		"@context": "https://schema.org",
		"@type": "Service",
		name: "スポットメンタルケア",
		description,
		url: page,
		serviceType: "オンラインカウンセリング（法人・団体向け）",
		areaServed: "JP",
		provider: { "@id": `${CORP.origin}/#organization`, "@type": "Organization", name: "株式会社remental", url: `${CORP.origin}/` },
	};
	return [
		`<link rel="canonical" href="${page}">`,
		prod ? "" : `<meta name="robots" content="noindex, nofollow">`,
		`<meta property="og:type" content="website">`,
		`<meta property="og:locale" content="ja_JP">`,
		`<meta property="og:site_name" content="株式会社remental">`,
		`<meta property="og:title" content="${title}">`,
		`<meta property="og:description" content="${description}">`,
		`<meta property="og:url" content="${page}">`,
		`<meta property="og:image" content="${CORP.origin}/spot-mentalcare/images/hero.jpg">`,
		`<meta name="twitter:card" content="summary_large_image">`,
		`<meta name="theme-color" content="#002F57">`,
		`<link rel="icon" href="/favicon.ico" sizes="any">`,
		`<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">`,
		`<link rel="apple-touch-icon" href="/apple-touch-icon.png">`,
		`<link rel="preload" as="image" href="/spot-mentalcare/images/hero.jpg" fetchpriority="high">`,
		`<script type="application/ld+json">${JSON.stringify(jsonld)}</script>`,
		prod
			? `<script async src="https://www.googletagmanager.com/gtag/js?id=${CORP.ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${CORP.ga4}');</script>`
			: "",
	]
		.filter(Boolean)
		.join("\n");
}

export const MAIN_TITLE = "スポットメンタルケア｜1名から使える企業・事務所・団体向けメンタルケア";
export const MAIN_DESC =
	"気になるメンバーを1名から指定して、公認心理師のオンラインカウンセリングを組織の負担で届けられる、企業・事務所・団体向けのサービス。今なら導入費用0円。";

export function renderSpot(url: URL, ind?: Industry): string {
	let html = lp;
	const page = `${CORP.origin}/spot-mentalcare/${ind ? `${ind.slug}/` : ""}`;
	if (ind) {
		html = swap(html, `<title>${MAIN_TITLE}</title>`, `<title>${ind.title}</title>`);
		html = swap(html, `content="${MAIN_DESC}"`, `content="${ind.description}"`);
		html = swap(html, HERO_H1, `<h1>${ind.h1.map((l) => `<span class="ln">${l}</span>`).join("<br>")}</h1>`);
		html = swap(html, HERO_LEAD_RE, `<p class="hero__lead">${ind.lead.map((l) => `<span class="ln">${l}</span>`).join("<br>")}</p>`);
		PROBLEM_P.forEach((p, i) => (html = swap(html, p, `<p>${ind.problems[i]}</p>`)));
		html = swap(html, CLOSE_RE, `<p class="problems__close">${ind.close}</p>`);
		const how = `<section class="section section--pale" aria-labelledby="ind-how"><div class="container"><div class="sec-head"><span class="label">FOR YOU</span><h2 id="ind-how">${ind.how.title}</h2><p>${ind.how.lead}</p></div><div class="about__how" style="margin:0">${ind.how.items
			.map(([b, p], i) => `<div class="how"><span class="n">0${i + 1}</span><b>${b}</b><p>${p}</p></div>`)
			.join("")}</div></div></section>\n\n`;
		html = swap(html, ABOUT_MARK, how + ABOUT_MARK);
		html = swap(html, FINAL_H2, `<h2>${ind.final}</h2>`);
		// どの業種ページから来たかを GA4 と Jicoo で見分ける
		html = html.replace(/\?ref=/g, `?ref=${ind.slug}-`);
	}
	html = swap(html, FOOTER_MARK, industryNav(ind?.slug) + FOOTER_MARK);
	const title = ind ? ind.title : MAIN_TITLE;
	const desc = ind ? ind.description : MAIN_DESC;
	return html.replace("</head>", `${headExtras(url, page, title, desc)}\n</head>`);
}
