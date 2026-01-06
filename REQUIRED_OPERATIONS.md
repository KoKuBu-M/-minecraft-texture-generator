# 完全自動化に必要な操作

抽象的な概念からテクスチャ生成、編集、BlockBench連携まで、すべてCursor上で完結させるために必要な操作です。

## ✅ 必須の操作

### 1. 依存関係のインストール

```bash
npm install
```

**必要なパッケージ:**
- `sharp` - 画像処理・リサイズ
- `canvas` - 画像描画・編集
- `openai` - AI画像生成（オプション）
- `chokidar` - ファイル監視
- `dotenv` - 環境変数管理

**インストールに失敗する場合:**
- Node.jsがインストールされているか確認: `node --version`
- ビルドツールが必要な場合があります（Windows: Visual Studio Build Tools、macOS: Xcode Command Line Tools、Linux: build-essential）

### 2. 環境変数ファイルの作成（オプション）

`.env`ファイルをプロジェクトルートに作成：

```
OPENAI_API_KEY=your_api_key_here
```

**注意:**
- AI画像生成を使用する場合のみ必要
- API Keyがない場合、プロシージャル生成（簡易版）が使用されます
- `.env`ファイルは`.gitignore`に含まれているため、Gitにコミットされません

## 🎯 使用方法

### 完全自動化（1コマンド）

```bash
npm run workflow "説明" <アイテム名> [サイズ] [オプション]
```

**例:**
```bash
# 基本的な使用
npm run workflow "青い魔法の杖" magic_staff 16

# AI生成を無効化
npm run workflow "緑の剣" sword 16 --no-ai

# 自動でBlockBenchを起動
npm run workflow "金のアイテム" gold_item 16 --launch
```

### ステップごとの実行

各ステップを個別に実行することも可能です：

1. **テクスチャ生成**
   ```bash
   npm run generate "説明" <アイテム名> [サイズ]
   ```

2. **テクスチャ編集**（オプション）
   ```bash
   npm run edit <テクスチャパス> <コマンド> <値>
   ```

3. **BlockBenchプロジェクト生成**
   ```bash
   npm run project create <アイテム名> [テクスチャパス] [サイズ]
   ```

## 📋 実行される処理

完全自動化ワークフローでは、以下の処理が自動実行されます：

1. ✅ **テクスチャ生成**
   - テキスト説明からテクスチャを生成
   - AI生成（OpenAI DALL-E）またはプロシージャル生成
   - `resourcepack/assets/minecraft/textures/item/` に保存

2. ✅ **モデルJSON生成**
   - Minecraft用のモデルJSONを自動生成
   - `resourcepack/assets/minecraft/models/item/` に保存

3. ✅ **BlockBenchプロジェクト生成**
   - `.bbmodel`ファイルを自動生成
   - テクスチャをBase64エンコードして埋め込み
   - `blockbench/` に保存

4. ✅ **テクスチャ統合**
   - 生成したテクスチャをBlockBenchプロジェクトに統合

5. ✅ **BlockBench起動**（`--launch`オプション時）
   - 生成したプロジェクトを自動で開く

## 🔧 カスタマイズ

### テクスチャ編集オプション

`scripts/complete-workflow.js`を編集して、デフォルトの編集オプションを設定できます。

### プロシージャル生成のカスタマイズ

`scripts/texture-generator.js`の`generateProceduralTexture`関数を編集して、生成ロジックをカスタマイズできます。

## ⚠️ 注意事項

1. **OpenAI API Key**
   - AI生成を使用する場合は、API Keyが必要です
   - API使用には料金がかかります（画像1枚あたり約$0.04）
   - API Keyがない場合、プロシージャル生成が使用されます

2. **テクスチャサイズ**
   - Minecraftの標準は16×16です
   - 32×32や64×64も使用可能ですが、リソースパックのサイズが大きくなります

3. **BlockBenchプロジェクト**
   - 生成された`.bbmodel`ファイルはBlockBenchで直接開けます
   - テクスチャはBase64エンコードされて埋め込まれています

## 🐛 トラブルシューティング

### npm installが失敗する

- Node.jsがインストールされているか確認
- ビルドツールが必要な場合があります
- ネットワーク接続を確認

### AI生成が失敗する

- `.env`ファイルに`OPENAI_API_KEY`が正しく設定されているか確認
- API Keyが有効か確認
- 失敗時は自動的にプロシージャル生成にフォールバックします

### BlockBenchが起動しない

- BlockBenchがインストールされているか確認
- 環境変数`BLOCKBENCH_PATH`が設定されているか確認

## 📚 詳細ドキュメント

- `AUTOMATION_GUIDE.md` - 詳細な使用方法
- `SETUP_REQUIRED.md` - セットアップ手順
- `scripts/README.md` - スクリプトの詳細

## 🎉 次のステップ

1. ✅ `npm install` で依存関係をインストール
2. ✅ `.env`ファイルを作成（オプション、AI生成を使用する場合）
3. ✅ `npm run workflow "説明" <アイテム名> 16 --launch` で実行
4. ✅ BlockBenchでモデルを調整（必要に応じて）
5. ✅ リソースパックをMinecraftに適用

以上です！これで完全自動化ワークフローが使用できます。
