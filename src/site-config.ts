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

/**
 * 申し込み・資料請求のボタンの行き先。2026-12-30 から Jicoo に直接つなぐ（Rioto 指定）。
 * diagnosis: 無料相談の予約（イベント business-mtg）、download: 資料請求のフォーム（37kJrBL59zGV）。
 * 2026-12-10〜12-30 は自前のページ（/business/soudan/・/business/shiryo/）に送っていた。ページ自体は残してある。
 * それより前は Jicoo のフォーム（組織診断 TsIogv9EWwor、資料請求 37kJrBL59zGV）を新しいタブで開いていた。
 * 記事本文に残っている古い Jicoo のボタンは utils/wp-groups.ts の OLD_FORMS で表示のときに差し替える
 */
export const LINKS = {
	diagnosis: "https://www.jicoo.com/t/remental/e/business-mtg",
	download: "https://www.jicoo.com/t/remental/f/37kJrBL59zGV",
};

/**
 * 資料請求ページ（/business/shiryo/、2026-12-10 Rioto のデザインをもとに作成）。
 * 送信先は Google Apps Script（hatarakukokoro/tools/shiryo-request-gas.js）。gasUrl が空のあいだはボタンを「準備中」にする
 */
/**
 * 無料相談の予約ページ（/business/soudan/、2026-12-10 Rioto のデザインをもとに作成）。
 * 予約は Jicoo のイベント「Kimochi｜無料相談」（60分）をページ内に埋め込む
 */
export const SOUDAN = {
	path: "/business/soudan/",
	/** 2026-12-31 Rioto「business-mtg に統一」（それまでは e/business） */
	jicooUrl: "https://www.jicoo.com/t/remental/e/business-mtg",
};

/**
 * 記事本文の組織診断の紹介を外す（utils/wp-groups.ts の cleanDiagnosis、2026-12-10 Rioto「案内しない」）のを、まだしない記事。
 * Kimochi 案内の第1段の試験記事と比べる記事は、判定（2026-12-19 ごろ）まで本文を変えないため。判定が済んだら空にする
 */
export const DIAGNOSIS_TEXT_HOLD: string[] = [
	"crusher-joshi",
	"fukihara",
	"moraharu-shokuba",
	"buka-kara-harassment",
	"kyushoku-itsukara",
	"kyushoku-chu-taishoku",
	"mental-fucho-ido",
	"sekuhara-jirei",
	"iukoto-kikanai-buka",
];

export const SHIRYO = {
	path: "/business/shiryo/",
	gasUrl: "https://script.google.com/macros/s/AKfycbyn-ZJgzxk_2QJU2Qzu7a8kxeDQckW4TMlikyQ8F9HavKACUDvhwFQw5asnlAXUjSqG/exec",
};

/** コラム（はたらくこころ研究所）のトップ。/business/ はサービスの LP（2026-12-19〜） */
export const COLUMN = { path: "/business/column/", label: "はたらくこころ研究所" };

/** 記事の下の「この記事を書いた人」（WordPress の著者欄と同じ内容） */
export const EDITORIAL = {
	name: "はたらくこころ研究所 編集部",
	position: "運営：株式会社remental",
	avatar: "/business/images/hataraku-editorial-avatar-300x300.png",
	url: "/business/column/",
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
	/** 2026-12-31 Rioto「直でいい」: LP（https://kimochi-care.net/lp_v2_work/）をやめ、登録ページへ直接 */
	href: "https://kimochi-mental.com/client/register",
	/** 第1段（2026-12 から約2週間）: 悩む本人が読んでいる記事6本 */
	slugs: [
		"crusher-joshi",
		"fukihara",
		"moraharu-shokuba",
		"buka-kara-harassment",
		"kyushoku-itsukara",
		"kyushoku-chu-taishoku",
		// 本人向けの新規記事は公開のときから（1日1本、2026-12-06〜）。つなぎの文は本文に書いてある
		"idou-kibou-taicho",
		"kyushoku-tsutaekata",
		"kasuhara-denwa",
		"kasuhara-mental",
		"kyushoku-chu-renraku",
		// 2026-12-22〜29 に1日1本公開（予約）
		"influenza-yasumiake-aisatsu",
		"kyushoku-chu-taishoku-tsutaekata",
		"fukihara-taisho",
		"buka-taishoku-shock",
		"shindansho-dase",
		"kyushoku-aisatsu",
		"kyushoku-2kaime",
		"shokuba-fukki-okashi",
		// 年末年始（12/30・1/1・1/2 公開）
		"shigoto-hajime-aisatsu",
		"yasumiake-ikitakunai",
		"toshiake-taishoku",
		"shigoto-osame-aisatsu", // 12/25 公開
		"taishoku-saishubi-aisatsu", // 12/26 公開
		"shinnenkai-ikitakunai", // 1/4 公開
		"tokiutsu-shigoto", // 1/5 公開
		"joshi-genin-taicho", // 1/8 公開
		"kasuhara-kaisha-taio", // 1/9 公開
		"shigoto-yametai-amae", // 1/3 公開
		"kyushoku-taishoku-docchi", // 1/6 公開
		"shigoto-muitenai", // 1/7 公開
		"shigoto-tsukareta", // 1/10 公開
		"taicho-furyo-taishoku", // 1/11 公開
	],
	/**
	 * 案内の前に置く「つなぎ」の段落（2026-12-05 Rioto「CTA の前に自然に Kimochi への流れを」）。
	 * 元の本文で案内の直前にあった会社向けの誘導文（サービス資料・組織診断へ）は、表示のときだけ外すか書き換える。
	 * prev: 直前の段落の書き出し（一致したときだけ外す）。prevKeep: 外した段落の代わりに残す文
	 */
	bridges: {
		"crusher-joshi": {
			mid: {
				prev: "ここまでの手順を、人事だけで進めるのは",
				text: "ここまでは会社の対応を見てきました。もし、この記事を読んでいるあなた自身が上司の言動に追い詰められているなら、会社が動くのを待つ間も、ひとりで抱え込まないでください。社内に言いにくいことは、社外の専門家に話すと、気持ちや状況を整理しやすくなることがあります。",
			},
			foot: {
				prev: "「性格の問題」で片づけず",
				prevKeep: "「性格の問題」で片づけず、仕組みで対応すれば、部下を守りながら上司にも改善の機会を与えられます。",
				text: "上司との関係に悩んでいる本人にとっては、会社が動くまでの時間がいちばんつらいものです。社内の誰にも言えないときは、社外のカウンセラーに今の気持ちを話すところから始めてみてください。",
			},
		},
		fukihara: {
			mid: {
				prev: "ここまでの手順で、会社としての対応の流れは整えられます。",
				text: "ここまでの手順で、会社としての対応の流れは整えられます。ただ、フキハラは「この程度で相談していいのか」とためらいやすく、毎日不機嫌な態度にさらされている本人ほど、ひとりで我慢しがちです。社内に言いにくいときは、社外の専門家に話して気持ちを整理するのも、ひとつの方法です。",
			},
			foot: {
				text: "職場の誰かの不機嫌に毎日気をつかい、疲れてしまっている方もいるかもしれません。社内では言葉にしにくい気持ちも、社外のカウンセラーになら話しやすいことがあります。",
			},
		},
		"moraharu-shokuba": {
			mid: {
				text: "モラハラに当たるかどうか迷う段階でも、つらさを感じているなら、それは相談してよい理由になります。社内の窓口に話す前に、社外の専門家と一緒に気持ちや出来事を整理する方法もあります。",
			},
			foot: {
				text: "もしあなた自身が職場の言動に傷ついているなら、「モラハラかどうか」の答えを待たずに、まず誰かに話してみてください。社内に言いにくいときは、社外のカウンセラーが話を聞きます。",
			},
		},
		"buka-kara-harassment": {
			mid: {
				prev: "ここまでの仕組みで、管理職が相談できる道筋は整えられます。",
				text: "ここまでの仕組みで、管理職が相談できる道筋は整えられます。ただ、部下との関係に悩む管理職ほど「上司なのに」と考えて、社内の誰にも言えずに抱え込みがちです。立場を気にせず話せる社外の専門家に、まず気持ちを聞いてもらうのも、ひとつの方法です。",
			},
			foot: {
				text: "部下からの言動に悩んでいる管理職の方は、ひとりで耐えようとしないでください。社内で話しにくいことも、社外のカウンセラーになら打ち明けやすいことがあります。",
			},
		},
		"kyushoku-itsukara": {
			mid: {
				prev: "開始日の判断は、診断書が出てから",
				text: "ここまでは会社の手続きを見てきました。一方で、休職を考えている本人にとっては、手続きより先に「休むかどうか」を決めること自体が大きな負担です。迷っている段階で、社外の専門家に気持ちを話して整理する方法もあります。",
			},
			foot: {
				text: "この記事を、休職を考えているご本人として読んだ方もいるかもしれません。休むかどうか迷っている気持ちは、社外のカウンセラーに話すと、整理しやすくなることがあります。",
			},
		},
		"kyushoku-chu-taishoku": {
			mid: {
				prev: "休職者の退職対応は、年に何度も",
				text: "休職者の退職対応は、年に何度もあるわけではないため、そのたびに手探りになりがちです。休職中に退職を考える本人も、先が見えない中でひとりで悩んでいることが少なくありません。会社にすぐには言えない迷いは、社外の専門家に話して整理する方法もあります。",
			},
			foot: {
				text: "休職中に辞めるかどうか迷っているご本人は、結論を急がなくて大丈夫です。手続きのことは会社に、気持ちのことは社外のカウンセラーに、と分けて相談すると、考えを整理しやすくなることがあります。",
			},
		},
	} as Record<string, Partial<Record<"mid" | "foot", { prev?: string; prevKeep?: string; text: string }>>>,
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
	{ label: "法人向けサービス（Kimochi for Biz）", href: "/business/" },
	{ label: "はたらくこころ研究所（コラム）", href: "/business/column/" },
	{ label: "こころ研修ナビ", href: "/business/kenshu/" },
	{ label: "無料チェックツール", href: "/business/tools/" },
	{ label: "スポットメンタルケア（1名から）", href: "/spot-mentalcare/" },
	{ label: "メディア方針", href: "/business/media-policy/" },
	{ label: "プライバシーポリシー", href: "/business/privacy-policy/" },
	{ label: "サイトマップ", href: "/sitemap/" },
	{ label: "運営会社", href: "https://remental.co.jp/", external: true },
];
