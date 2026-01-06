# クイックリファレンス

よく使うコマンドと手順のまとめです。

## 🚀 よく使うコマンド

### テクスチャ生成と適用（完全自動化）

```bash
# テクスチャ生成 → BlockBenchプロジェクト作成 → Minecraftに適用
npm run workflow "説明" <アイテム名> 16 --no-ai --apply

# Minecraftも自動起動
npm run workflow "説明" <アイテム名> 16 --no-ai --apply --launch-minecraft
```

### リソースパックをMinecraftに適用

```bash
# リソースパックを適用
npm run apply

# リソースパックを適用してMinecraftを起動
npm run minecraft
```

### BlockBenchの起動

```bash
# BlockBenchを起動
scripts\launch-blockbench.bat

# 特定のプロジェクトを開く
scripts\launch-blockbench.bat blockbench\my_item.bbmodel
```

### GitHub管理

```bash
# GitHubセットアップ
npm run setup-github
```

## 📝 使用例

### 例1: 和風な刀のテクスチャを作成

```bash
npm run workflow "Japanese katana sword, traditional samurai blade" iron_sword 16 --no-ai --apply
```

### 例2: 魔法の杖を作成

```bash
npm run workflow "blue magic staff with gold handle" magic_staff 16 --no-ai --apply
```

### 例3: カスタムアイテムを作成（BlockBenchで編集）

```bash
# テクスチャとプロジェクトを生成
npm run workflow "red sword" custom_sword 16 --no-ai

# BlockBenchで編集
scripts\launch-blockbench.bat blockbench\custom_sword.bbmodel

# Minecraftに適用
npm run apply
```

## 🎮 Minecraft起動構成

- **推奨**: 最新リリース版（1.20.6以降）または1.20.x系
- **対応バージョン**: Minecraft 1.20.3以降（pack_format: 15）

詳細は `MINECRAFT_SETUP.md` を参照してください。

## 📦 ファイル構成

```
.
├── resourcepack/          # Minecraftリソースパック
│   ├── pack.mcmeta        # リソースパックのメタデータ
│   └── assets/
│       └── minecraft/
│           ├── models/   # アイテムモデル
│           └── textures/  # アイテムテクスチャ
├── blockbench/            # BlockBenchプロジェクト
├── scripts/              # 自動化スクリプト
└── *.md                  # ドキュメント
```

## 🔧 トラブルシューティング

### テクスチャが表示されない

1. リソースパックが有効になっているか確認
2. Minecraftのバージョンが1.20.3以降か確認
3. ゲーム内でアイテムを手に持って確認

### Gitが認識されない

1. Gitをインストール: https://git-scm.com/download/win
2. Cursorのターミナルを再起動
3. `git --version` で確認

### npm installが失敗する

1. Node.jsがインストールされているか確認
2. ネットワーク接続を確認
3. 管理者権限で実行してみる

詳細は各ドキュメントを参照してください。
