/**
 * サイト全体の設定のうち、CMS に置かないもの（運営会社、ヘッダー・フッターのリンク、
 * カテゴリの一覧、申し込みボタンの行き先）。ここを直して再デプロイすると反映される。
 */

export const SITE = {
	/** 本番の住所。canonical とサイトマップはこちらで書く。これ以外のホスト（workers.dev）は noindex */
	origin: "https://remental.co.jp",
	/** GA4 の測定 ID（WordPress 版と同じ）。本番の住所のときだけ読み込む */
	ga4: "G-6D5X78FP1M",
	operator: "株式会社remental",
	operatorUrl: "https://remental.co.jp/",
	tagline: "ストレスチェックから休職・復職まで。企業のメンタルヘルス実務メディア",
};

/** 申し込み・資料請求（Jicoo）。どちらも新しいタブで開く */
export const LINKS = {
	diagnosis: "https://www.jicoo.com/t/remental/f/TsIogv9EWwor",
	download: "https://www.jicoo.com/t/remental/f/37kJrBL59zGV",
};

/** 記事の下の「この記事を書いた人」（WordPress の著者欄と同じ内容） */
export const EDITORIAL = {
	name: "はたらくこころ研究所 編集部",
	position: "運営：株式会社remental",
	avatar: "/business/images/hataraku-editorial-avatar-300x300.png",
	url: "/business/",
	description: [
		"はたらくこころ研究所は、株式会社remental が運営する、職場のメンタルヘルスの情報メディアです。編集部では、産業医や保健師などの産業保健の担当者がいない会社で人事・総務・経営を担う方に向けて、ストレスチェック、休職・復職、ハラスメント対策、管理職のラインケアなどの実務をまとめています。",
		"法令や制度に関する記事は、厚生労働省など公的機関が公表している情報をもとに作成し、制度の改正にあわせて見直しています。",
	],
};

/** 記事ページのバナー（パソコンは右の列、スマホは本文の下） */
export const SIDE_BANNER = {
	src: "/business/images/kokorocheck-shiryo-banner.jpg",
	alt: "ココロチェック。ストレスチェックも、相談窓口も、こころに関する研修も、これひとつで。資料を無料でダウンロード",
	href: LINKS.download,
};

/**
 * Kimochi（個人向けオンラインカウンセリング）の案内（2026-12-05 Rioto 依頼）。
 * slugs の記事だけ、本文の「資料ダウンロード」枠と最後の申し込み枠・右の列の申し込みカード・スマホの下のバーを
 * Kimochi の案内に差し替える（会社向けは記事末に小さなリンクで残す）。元に戻すときは slugs から消すだけ。
 * 記事のタイトル・本文・見出しは変えない（順位を崩さないため）。
 * リンクには ?ref=hataraku と UTM（utm_campaign は記事のスラッグ）を付ける。GA4 では cta_target=toc_kimochi
 */
export const KIMOCHI = {
	href: "https://kimochi-care.net/lp_v2_work/",
	/** 第1段（2026-12 から約2週間）: 悩む本人が読んでいる記事6本 */
	slugs: [
		"crusher-joshi",
		"fukihara",
		"moraharu-shokuba",
		"buka-kara-harassment",
		"kyushoku-itsukara",
		"kyushoku-chu-taishoku",
	],
};

export function kimochiUrl(slug: string): string {
	const u = new URL(KIMOCHI.href);
	u.searchParams.set("ref", "hataraku");
	u.searchParams.set("utm_source", "hatarakukokoro");
	u.searchParams.set("utm_medium", "referral");
	u.searchParams.set("utm_campaign", slug);
	return u.toString();
}

/**
 * 記事ページの「人気記事」（上から1位〜）。EmDash には閲覧数がないので手で選ぶ。
 * 最初は WordPress の人気記事ウィジェット（閲覧数順、2026-11-08 時点）と同じ5本
 */
export const POPULAR_SLUGS = [
	"kasuhara-poster",
	"fukushoku-aisatsu",
	"mental-yowai-buka",
	"anzen-eisei-iinkai-neta",
	"shobyo-teatekin-kaisha",
];

export interface Category {
	slug: string;
	label: string;
	/** カテゴリページの説明文（CMS 側に説明があればそちらを優先） */
	description: string;
	/** ヘッダーのメニューに出すか */
	nav: boolean;
}

/** 表示順どおり。slug は CMS のカテゴリのスラッグと同じにする */
export const CATEGORIES: Category[] = [
	{
		slug: "stress-check",
		label: "ストレスチェック",
		description:
			"ストレスチェックの実施手順、集団分析の読み方、高ストレス者への対応など、担当者が押さえておきたい実務をまとめています。",
		nav: true,
	},
	{
		slug: "mental-health",
		label: "メンタルヘルス対策",
		description:
			"職場のメンタルヘルス対策の進め方を、産業保健の担当者がいない会社でも取り組める形でまとめています。",
		nav: true,
	},
	{
		slug: "leave",
		label: "休職・復職・離職",
		description:
			"メンタル不調による休職の手続き、復職の判断と支援、離職を防ぐための対応をまとめています。",
		nav: true,
	},
	{
		slug: "harassment",
		label: "ハラスメント対策",
		description:
			"ハラスメントの予防、相談窓口の整え方、起きたときの対応など、職場で必要な取り組みをまとめています。",
		nav: true,
	},
	{
		slug: "line-care",
		label: "管理職・ラインケア",
		description:
			"部下の不調に早く気づくためのラインケアや、管理職が日ごろからできる関わり方をまとめています。",
		nav: true,
	},
	{
		slug: "human-capital",
		label: "人的資本経営・マネジメント",
		description:
			"人的資本経営や組織づくりの観点から、社員の心の健康と働きやすさを高める取り組みをまとめています。",
		nav: false,
	},
];

export const NAV_CATEGORIES = CATEGORIES.filter((category) => category.nav);

/**
 * こころ研修ナビ（/business/kenshu/）。研修の一覧は CMS の「研修」（trainings）。
 * 相談・講師掲載の申し込みは Jicoo のフォームへ（2026-11-09 Rioto 作成）。formUrl が空のあいだはボタンを「準備中」にする。
 * prefillEntry は Google フォームを使うときの研修名の欄の entry 番号（Jicoo では使わないので空）
 */
export const KENSHU = {
	path: "/business/kenshu/",
	formUrl: "https://www.jicoo.com/t/remental/f/LeMBxTC8QLak",
	/** 研修講師として掲載したい人の申し込み（Jicoo の予約ページ「研修講師採用（30min）」、2026-11-10 Rioto 指定） */
	providerUrl: "https://www.jicoo.com/t/remental/e/9PWI47WQnBGw",
	prefillEntry: "",
};

export const FOOTER_LINKS: Array<{ label: string; href: string; external?: boolean }> = [
	{ label: "こころ研修ナビ", href: "/business/kenshu/" },
	{ label: "無料チェックツール", href: "/business/tools/" },
	{ label: "スポットメンタルケア（1名から）", href: "/spot-mentalcare/" },
	{ label: "メディア方針", href: "/business/media-policy/" },
	{ label: "プライバシーポリシー", href: "/business/privacy-policy/" },
	{ label: "運営会社", href: "https://remental.co.jp/", external: true },
];
