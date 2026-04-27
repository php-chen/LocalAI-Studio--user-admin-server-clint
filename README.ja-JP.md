# Local Admin Server Client

[**English**](README.md) | [**简体中文**](README.zh-CN.md) | [**한국어**](README.ko-KR.md) | [**Español**](README.es-ES.md) | [**Français**](README.fr-FR.md) | [**Deutsch**](README.de-DE.md) | [**Back to Home**](README.md)

---

## 📋 プロジェクト紹介

これは React + TypeScript + Vite ベースのモダンなバックエンド管理システムフロントエンドプロジェクトで、LocalAI Studio にユーザー管理、作品管理、ポイント管理、タスク管理などの完全なバックエンド機能サポートを提供します。

## 🛠️ 技術スタック

- **フレームワーク**: React 19 + TypeScript
- **ビルドツール**: Vite
- **UI コンポーネントライブラリ**: Ant Design 6
- **スタイリング**: Tailwind CSS
- **ルーティング**: React Router DOM 7
- **HTTP クライアント**: Axios
- **コード品質**: ESLint

## ✨ 機能

### 🔐 ユーザー認証システム
- セキュアログイン: RSA-OAEP パスワード暗号化
- キャプチャ保護: ブルートフォース攻撃防止
- トークン管理: 自動更新メカニズム
- 権限制御: プライベートルート保護
- ユーザー登録

### 📊 バックエンド管理
- **ダッシュボード**: データ概要
- **ユーザー管理**: 完全な CRUD 操作
- **作品管理**: 画像/動画プレビュー、ファイルダウンロード
- **ポイント管理**: ユーザーポイント管理
- **タスク管理**: タスク状態追跡
- **AI モデル設定**: モデルパラメータ管理
- **設定**: システム設定

### 🎨 UI 機能
- レスポンシブデザイン: 各種画面サイズに対応
- モダン UI: Ant Design ベース
- ステータスマッピング: 英語ステータスコードを中国語表示に変換
- スマート切り捨て: 長い ID と UUID を自動切り捨て
- ワンクリックコピー: クリックで完全なコンテンツをコピー

## 📁 プロジェクト構造

```
user-admin-server-clint/
├── public/                # 静的アセット
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/              # API 関連
│   │   ├── axios.ts      # Axios インスタンス設定
│   │   └── openapi.json  # API ドキュメント
│   ├── components/       # 共通コンポーネント
│   │   ├── Header.tsx    # ヘッダーナビゲーション
│   │   ├── Layout.tsx    # レイアウトコンポーネント
│   │   └── Sidebar.tsx   # サイドバー
│   ├── pages/            # ページコンポーネント
│   │   ├── Dashboard.tsx # ホームページ
│   │   ├── Login.tsx     # ログインページ
│   │   ├── Register.tsx  # 登録ページ
│   │   ├── Users.tsx     # ユーザー管理
│   │   ├── Works.tsx     # 作品管理
│   │   ├── Points.tsx    # ポイント管理
│   │   ├── Tasks.tsx     # タスク管理
│   │   ├── AIModels.tsx  # AI モデル設定
│   │   └── Settings.tsx  # 設定
│   ├── routes/           # ルート設定
│   │   └── index.tsx
│   ├── utils/            # ユーティリティ関数
│   │   └── passwordEncryptor.ts # パスワード暗号化ユーティリティ
│   ├── App.tsx           # ルートコンポーネント
│   └── main.tsx          # エントリーファイル
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## 🚀 クイックスタート

### 要件
- Node.js >= 18
- pnpm >= 8

### 依存関係のインストール
```bash
pnpm install
```

### 開発モード
```bash
pnpm dev
```

### 本番用ビルド
```bash
pnpm build
```

### ビルド結果のプレビュー
```bash
pnpm preview
```

### コードリント
```bash
pnpm lint
```

## 📡 API 設定

プロジェクトは `/api` をベースパスとして使用し、`src/api/axios.ts` で設定します：

```typescript
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  withCredentials: true,
});
```

バックエンドアドレスを変更するには、`baseURL` 設定を更新します。

## 🔧 設定

### Vite 設定
- 開発サーバーポート: デフォルト 5173
- プロキシ: `vite.config.ts` で API プロキシを設定

### 環境変数
`.env`、`.env.development`、`.env.production` ファイルを作成して環境変数を設定します。

## 📝 開発ガイド

### 新しいページの追加
1. `src/pages/` に新しいページコンポーネントを作成
2. `src/routes/index.tsx` にルート設定を追加
3. （必要に応じて）`src/components/Sidebar.tsx` にナビゲーションメニューを追加

### API コール
`src/api/axios.ts` からエクスポートされた `api` インスタンスを使用して HTTP リクエストを実行します：

```typescript
import api from '../api/axios';

const response = await api.get('/your-endpoint');
```

## 📄 ライセンス

[MIT License](LICENSE)

## 🤝 貢献

Issue や Pull Request をお待ちしています！

## 📮 お問い合わせ

ご質問がある場合は、以下の方法でお問い合わせください：
- Issue を提出
- メールを送信

---

## 🌍 その他の言語

- [English](README.md)
- [简体中文](README.zh-CN.md)
- [한국어](README.ko-KR.md)
- [Español](README.es-ES.md)
- [Français](README.fr-FR.md)
- [Deutsch](README.de-DE.md)

---

[**Back to Top ↑**](#local-admin-server-client)
