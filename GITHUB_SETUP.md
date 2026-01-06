# GitHub管理のセットアップガイド

このプロジェクトをGitHubで管理するための手順です。

## 必要なツール

### 1. Gitのインストール

Gitがインストールされていない場合、以下からダウンロードしてください：

**Windows:**
- https://git-scm.com/download/win
- ダウンロードしたインストーラーを実行
- デフォルト設定でインストール（「次へ」をクリック）

インストール後、Cursorのターミナルを再起動してください。

## GitHubリポジトリの作成

### 方法1: GitHubで新規作成（推奨）

1. **GitHubにログイン**
   - https://github.com にアクセス
   - アカウントがない場合は作成

2. **新しいリポジトリを作成**
   - 右上の「+」→「New repository」
   - リポジトリ名を入力（例: `minecraft-texture-generator`）
   - 「Public」または「Private」を選択
   - 「Create repository」をクリック

3. **リポジトリのURLをコピー**
   - 例: `https://github.com/your-username/minecraft-texture-generator.git`

### 方法2: 既存のリポジトリを使用

既にGitHubリポジトリがある場合、そのURLを使用できます。

## ローカルでGitを初期化

以下のコマンドをCursorのターミナルで実行してください：

```bash
# Gitリポジトリを初期化
git init

# すべてのファイルを追加
git add .

# 最初のコミット
git commit -m "Initial commit: Minecraft texture generator with BlockBench integration"

# GitHubリポジトリに接続（URLを実際のものに置き換えてください）
git remote add origin https://github.com/your-username/minecraft-texture-generator.git

# メインブランチを設定
git branch -M main

# GitHubにプッシュ
git push -u origin main
```

## コミットとプッシュのベストプラクティス

### 定期的なコミット

作業が完了したら、定期的にコミットしてください：

```bash
# 変更を確認
git status

# 変更を追加
git add .

# コミット
git commit -m "説明: 何を変更したか"

# GitHubにプッシュ
git push
```

### コミットメッセージの例

- `"Add: 和風な刀のテクスチャを追加"`
- `"Fix: テクスチャ生成のバグを修正"`
- `"Update: READMEに使用方法を追加"`

## 含めるべきファイル

✅ **含める:**
- ソースコード（`scripts/`）
- 設定ファイル（`package.json`, `.gitignore`）
- ドキュメント（`*.md`）
- リソースパックのテンプレート（`resourcepack/`）

❌ **含めない（.gitignoreで除外済み）:**
- `node_modules/` - 依存関係（`npm install`で再生成可能）
- `.env` - API Keyなどの機密情報
- `*.bbmodel` - BlockBenchプロジェクトファイル（大きい場合がある）

## セキュリティ注意事項

⚠️ **重要**: `.env`ファイルは絶対にコミットしないでください！

`.env`ファイルには以下のような機密情報が含まれます：
- OpenAI API Key
- その他のAPI Key

`.gitignore`に既に含まれていますが、確認してください。

## トラブルシューティング

### Gitが認識されない

1. Gitがインストールされているか確認：
   ```bash
   git --version
   ```

2. Cursorのターミナルを再起動

3. 環境変数PATHにGitが含まれているか確認

### プッシュが失敗する

1. GitHubの認証情報を確認
2. リモートURLが正しいか確認：
   ```bash
   git remote -v
   ```

### 大きなファイルのエラー

`.bbmodel`ファイルが大きい場合、`.gitignore`で除外されています。
必要に応じて、Git LFS（Large File Storage）を使用することもできます。

## 次のステップ

1. ✅ Gitをインストール
2. ✅ GitHubリポジトリを作成
3. ✅ ローカルでGitを初期化
4. ✅ 最初のコミットとプッシュ
5. ✅ 定期的にコミットとプッシュ

詳細は各コマンドのヘルプを参照してください：
```bash
git help
```
