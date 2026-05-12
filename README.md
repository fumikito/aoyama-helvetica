# AOYAMA CONNECT

WordPress Meetup Tokyo 2026.05.20 の登壇「**丁寧丁寧丁寧に（page-*.phpを作る）**」用のデモサイト。

> 架空のグローバル企業 TOA Holdings が、Meetup のエンタープライズ部門を買収して立ち上げた架空の合弁会社「AOYAMA CONNECT」のティザーサイト。エンタープライズ案件のはずなのに、結局は人と人との対話とコミュニティに帰ってくる──そんな craft 系の雰囲気を、登壇で「食らった HTML」として提示するための素材です。

公開URL: https://takahashifumiki.com/etc/wpmeetup20260520/

---

## 技術スタック

すべて CDN 経由でロードしています。ビルドツールはなし。

- [Tailwind CSS (Play CDN)](https://cdn.tailwindcss.com) — utility-first CSS
- [GSAP 3 + ScrollTrigger](https://greensock.com/gsap/) — スクロール連動アニメーション
- [Lenis](https://github.com/darkroomengineering/lenis) — 慣性スクロール
- [@dotlottie/player-component](https://www.npmjs.com/package/@dotlottie/player-component) — `.lottie` 形式のロゴ消し込みアニメ再生
- Google Fonts (Inter / Noto Sans JP)

## ディレクトリ構成

```
.
├── index.html             # 1ページ完結
├── css/
│   └── style.css          # Tailwind で足りない調整
├── js/
│   └── main.js            # Lenis + GSAP + フォーム制御
├── images/
│   ├── hero-bg.mp4        # Hero 背景動画
│   ├── logo-revealing.lottie  # ロゴ消し込み (dotLottie)
│   └── tokyo-bg.webp      # Services 背景画像
├── .htaccess              # Apache 用 MIME / キャッシュ設定
└── aoyama-helvetica.aep   # AfterEffects プロジェクト（Lottie 制作元）
```

## セクション構成

1. **Hero** — 背景動画 + Lottie ロゴ消し込み + リード
2. **About** — 買収の背景、コミュニティへの投資理念
3. **Services** — Community Strategy / Enterprise WordPress / Meetup Operations
4. **Upcoming Meetups** — 次回ミートアップ告知
5. **News** — プレスリリース 3件（**WordPress 化のとき、ここがクエリブロックに置き換わる**想定）
6. **Contact** — お問い合わせフォーム（送信は走らない）
7. **Footer**

各セクションには `#hero` / `#about` / `#services` / `#meetups` / `#news` / `#contact` と明示的に `id` を振ってあり、後で WordPress のブロックパターンやブロックに分解する際の境界として使えます。

## ローカルで動かす

ビルド不要。HTTP サーバーを立てるだけ。

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## デプロイ

静的ファイルなので、サブディレクトリ配下を含むどこにアップしても動きます。Apache 環境では同梱の `.htaccess` で `.lottie` の MIME type（`application/zip`）と簡単なキャッシュ設定を行っています。

## ライセンス・謝辞

- **背景動画**: [Happy Friends Running in Nature (Mixkit)](https://mixkit.co/free-stock-video/happy-friends-running-in-nature-36913/)
- **Meetup ロゴ**: [Meetup Brand Media](https://www.meetup.com/media/)
- **Tokyo 背景**: https://www.pexels.com/ja-jp/photo/8007650/ を `cwebp -q 80` で圧縮

サイト内の登場人物・社名・住所はすべて架空です。
