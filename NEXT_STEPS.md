# 次のステップと使い方

プロジェクトのセットアップが完了しました！これから使える機能と、今後の使い方をまとめます。

## ✅ 完了した設定

- ✅ Node.jsとnpmのインストール
- ✅ 依存関係のインストール
- ✅ Gitの設定
- ✅ GitHubリポジトリへの接続
- ✅ 初期コミットとプッシュ

## 🎯 今すぐ使える機能

### 1. 完全自動化ワークフロー（推奨）

```bash
# テキスト説明からテクスチャ生成 → BlockBench → Minecraft適用
npm run workflow "説明" <アイテム名> 16 --no-ai --apply --launch-minecraft
```

**例: 和風な刀**
```bash
npm run workflow "Japanese katana sword, dark steel blade" iron_sword 16 --no-ai --apply
```

### 2. 個別機能

```bash
# テクスチャ生成のみ
npm run generate "説明" <アイテム名> 16

# リソースパックをMinecraftに適用
npm run apply

# BlockBenchを起動
scripts\launch-blockbench.bat
```

## 📝 よくある使い方

### 新しいアイテムテクスチャを作成

1. **テクスチャを生成**
   ```bash
   npm run workflow "説明" item_name 16 --no-ai --apply
   ```

2. **Minecraftで確認**
   - Minecraftを起動
   - リソースパックを有効化
   - ゲーム内で確認

3. **必要に応じて編集**
   ```bash
   # BlockBenchで編集
   scripts\launch-blockbench.bat blockbench\item_name.bbmodel
   ```

### 変更をGitHubに保存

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

## 🔧 オプション設定

### OpenAI API Keyを設定（AI生成を使用する場合）

1. `.env`ファイルを作成
2. 以下を記述：
   ```
   OPENAI_API_KEY=your_api_key_here
   ```
3. AI生成を使用：
   ```bash
   npm run workflow "説明" item_name 16 --apply
   # --no-ai を付けない
   ```

### BlockBenchのパス設定（自動検出されない場合）

```bash
set BLOCKBENCH_PATH=C:\Program Files\Blockbench\Blockbench.exe
```

## 📚 ドキュメント一覧

- `README.md` - プロジェクトの概要
- `QUICK_REFERENCE.md` - よく使うコマンド
- `AUTOMATION_GUIDE.md` - 完全自動化の詳細
- `MINECRAFT_SETUP.md` - Minecraftでの確認方法
- `PROJECT_SUMMARY.md` - プロジェクトの全体像

## 🎮 Minecraftでの確認

1. **起動構成**: 1.20.3以降を選択
2. **リソースパック**: 「cursor-texture-pack」を有効化
3. **確認**: ゲーム内でアイテムを確認

## 💡 ヒント

- テクスチャサイズは通常16×16（Minecraftの標準）
- より詳細なテクスチャには32×32や64×64も使用可能
- AI生成を使用すると、より高品質なテクスチャが生成されます
- プロシージャル生成（--no-ai）は無料で使用できます

## 🐛 問題が発生したら

各ドキュメントの「トラブルシューティング」セクションを参照してください。

## 🎉 準備完了！

これで、抽象的な概念からMinecraftアイテムテクスチャの作成まで、すべてCursor上で完結できます！

試してみたいアイテムがあれば、いつでもお知らせください。
