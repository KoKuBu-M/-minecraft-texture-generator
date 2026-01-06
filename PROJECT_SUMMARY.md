# プロジェクト概要

このプロジェクトは、**抽象的な概念からMinecraftアイテムのテクスチャ生成、編集、BlockBench連携、Minecraft適用まで、すべてCursor上で完結させる**完全自動化システムです。

## 🎯 主な機能

### 1. テキストからテクスチャ生成
- AI生成（OpenAI DALL-E）またはプロシージャル生成
- 自然言語の説明からテクスチャを自動生成

### 2. テクスチャ編集
- リサイズ、明度・コントラスト調整
- 色適用、フィルター適用

### 3. BlockBench連携
- プロジェクトファイルの自動生成
- テクスチャの自動統合
- BlockBenchの自動起動

### 4. Minecraft自動適用
- リソースパックの自動配置
- Minecraftの自動起動（オプション）

## 📁 プロジェクト構造

```
.
├── resourcepack/              # Minecraftリソースパック
│   ├── pack.mcmeta
│   └── assets/minecraft/
│       ├── models/item/        # アイテムモデル
│       └── textures/item/     # アイテムテクスチャ
├── blockbench/                # BlockBenchプロジェクト
├── scripts/                   # 自動化スクリプト
│   ├── texture-generator.js   # テクスチャ生成
│   ├── texture-editor.js      # テクスチャ編集
│   ├── blockbench-project-generator.js  # BlockBenchプロジェクト生成
│   ├── complete-workflow.js   # 完全自動化ワークフロー
│   └── apply-to-minecraft.js  # Minecraft適用
└── *.md                       # ドキュメント
```

## 🚀 クイックスタート

### 1. セットアップ

```bash
# 依存関係のインストール
npm install

# Gitユーザー情報の設定（初回のみ）
git config --global user.name "your-name"
git config --global user.email "your-email@example.com"
```

### 2. 完全自動化ワークフロー

```bash
# テクスチャ生成 → BlockBench → Minecraft適用
npm run workflow "説明" <アイテム名> 16 --no-ai --apply --launch-minecraft
```

### 3. 個別機能

```bash
# テクスチャ生成のみ
npm run generate "説明" <アイテム名> 16

# リソースパックをMinecraftに適用
npm run apply

# BlockBenchを起動
scripts\launch-blockbench.bat
```

## 📚 ドキュメント

- `README.md` - プロジェクトの概要と基本的な使い方
- `AUTOMATION_GUIDE.md` - 完全自動化ワークフローの詳細
- `QUICK_REFERENCE.md` - よく使うコマンドのクイックリファレンス
- `MINECRAFT_SETUP.md` - Minecraftでの確認方法
- `GITHUB_SETUP.md` - GitHub管理のセットアップ
- `GIT_SETUP_GUIDE.md` - Git設定ガイド

## 🔧 技術スタック

- **Node.js** - 実行環境
- **sharp** - 画像処理
- **openai** - AI画像生成（オプション）
- **BlockBench** - 3Dモデリングツール
- **Minecraft Java Edition** - ゲーム

## 📝 使用例

### 例1: 和風な刀のテクスチャ

```bash
npm run workflow "Japanese katana sword, traditional samurai blade" iron_sword 16 --no-ai --apply
```

### 例2: 魔法の杖

```bash
npm run workflow "blue magic staff with gold handle" magic_staff 16 --no-ai --apply
```

## ⚙️ 設定

### OpenAI API Key（オプション）

`.env`ファイルを作成：

```
OPENAI_API_KEY=your_api_key_here
```

### BlockBenchのパス

環境変数で設定：

```bash
set BLOCKBENCH_PATH=C:\Program Files\Blockbench\Blockbench.exe
```

## 🎮 Minecraftでの確認

1. Minecraftを起動（1.20.3以降）
2. **オプション** → **リソースパック**
3. 「cursor-texture-pack」を有効化
4. ゲーム内で確認

## 📦 GitHub管理

```bash
# 変更をコミット
git add .
git commit -m "変更内容"
git push
```

## 🐛 トラブルシューティング

詳細は各ドキュメントの「トラブルシューティング」セクションを参照してください。

## 📄 ライセンス

MIT License
