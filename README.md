# Minecraft アイテムテクスチャ作成プロジェクト

BlockBenchを使用してマインクラフトのアイテムテクスチャを作成するためのプロジェクトです。

**GitHub**: https://github.com/KoKuBu-M/-minecraft-texture-generator

## プロジェクト構造

```
.
├── resourcepack/              # Minecraftリソースパック
│   ├── pack.mcmeta           # リソースパックのメタデータ
│   ├── assets/
│   │   └── minecraft/
│   │       ├── models/       # アイテムモデル
│   │       └── textures/     # アイテムテクスチャ
│   └── textures/             # カスタムテクスチャ（必要に応じて）
└── blockbench/               # BlockBenchプロジェクトファイル
```

## BlockBenchでの作業手順

### 1. BlockBenchのインストール
- [BlockBench公式サイト](https://www.blockbench.net/)からダウンロード
- インストール後、BlockBenchを起動

### 2. 新規プロジェクトの作成
1. **ファイル** → **新規プロジェクト** → **ブロック/アイテム**
2. プロジェクト名を入力
3. テクスチャサイズ: **16×16**（Minecraftのデフォルト）

### 3. モデルの作成
- **キューブを追加**ボタンで形状を作成
- サイズ、位置、回転を調整

### 4. テクスチャの作成
1. **ペイント**タブに移動
2. **新規作成**をクリック
3. テクスチャ名を入力（例: `custom_item`）
4. 解像度: **16×16**
5. ペイントツールで描画

### 5. エクスポート
- **ファイル** → **エクスポート** → **Bedrock Geometry**（Bedrock版の場合）
- または **Java Block/Item**（Java版の場合）

### 6. ファイルの配置
- モデルファイル → `resourcepack/assets/minecraft/models/item/`
- テクスチャファイル → `resourcepack/assets/minecraft/textures/item/`

## リソースパックの適用方法

1. `resourcepack`フォルダをMinecraftの`resourcepacks`フォルダにコピー
   - Windows: `%appdata%\.minecraft\resourcepacks\`
2. Minecraftを起動
3. **オプション** → **リソースパック** → 作成したパックを有効化

## 🎯 完全自動化ワークフロー（新機能！）

**抽象的な概念からテクスチャ生成、編集、BlockBench連携まで、すべてCursor上で完結！**

### クイックスタート

```bash
# 依存関係のインストール
npm install

# 完全自動化（1コマンドで全て完了）
npm run workflow "赤い剣、金色の柄" sword 16 --launch
```

これだけで以下が自動実行されます：
1. ✅ テクスチャ生成（AIまたはプロシージャル）
2. ✅ モデルJSON生成
3. ✅ BlockBenchプロジェクト生成
4. ✅ テクスチャ統合
5. ✅ BlockBench起動

### OpenAI API Keyの設定（オプション）

AI画像生成を使用する場合、`.env`ファイルを作成：

```bash
OPENAI_API_KEY=your_api_key_here
```

**注意**: API Keyがない場合でも、プロシージャル生成（簡易版）が使用されます。

詳細は `AUTOMATION_GUIDE.md` を参照してください。

## 🚀 BlockBenchの起動

### ローカルBlockBenchを起動

```bash
# Windows（推奨）
scripts\launch-blockbench.bat

# Node.jsがインストールされている場合
npm run launch
```

詳細は `BLOCKBENCH_OPERATIONS.md` を参照してください。

## Cursor連携機能

### 🚀 ブラウザ版BlockBenchとの連携（推奨）

Cursorのブラウザ連携機能を使用して、BlockBenchのウェブ版を直接操作できます！

1. **ブラウザでBlockBenchを開く**: https://web.blockbench.net/
2. **Cursor上で自然言語で操作**:
   - 「BlockBenchで新しいアイテムプロジェクトを作成して」
   - 「テクスチャを描画して」
   - 「モデルをエクスポートして」

詳細は `CURSOR_INTEGRATION.md` を参照してください。

### 自動化スクリプト

このプロジェクトには、BlockBenchのワークフローを自動化するスクリプトが含まれています：

```bash
# 依存関係のインストール（Node.jsが必要）
npm install

# 新規プロジェクトのセットアップ
npm run setup

# ファイル変更の監視（自動配置）
npm run watch

# 既存プロジェクトから自動エクスポート
npm run export
```

**Node.jsがインストールされていない場合:**
```bash
# Windows用バッチスクリプト
scripts\quick-setup.bat
```

詳細は `scripts/README.md` を参照してください。

## 🎮 Minecraftでの確認方法

### 起動構成の選択

**推奨**: **最新リリース版**（例: 1.20.6、1.21.x）または**1.20.x系**を選択してください。

現在のリソースパックは `pack_format: 15` に設定されており、**Minecraft 1.20.3以降**で使用可能です。

詳細は `MINECRAFT_SETUP.md` を参照してください。

### リソースパックの有効化

1. Minecraftを起動
2. **オプション** → **リソースパック**
3. 「**cursor-texture-pack**」を選択して有効化
4. ゲームを開始して確認

## 📦 GitHub管理

このプロジェクトをGitHubで管理する場合：

```bash
# GitHubセットアップ（初回のみ）
npm run setup-github

# その後、GitHubでリポジトリを作成して接続
# 詳細は GITHUB_SETUP.md を参照
```

詳細は `GITHUB_SETUP.md` を参照してください。

## 参考リンク
- [BlockBench公式サイト](https://www.blockbench.net/)
- [BlockBenchウェブ版](https://web.blockbench.net/)
- [Minecraft公式ドキュメント](https://minecraft.wiki/)
