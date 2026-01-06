# 完全自動化ワークフローガイド

抽象的な概念からテクスチャ生成、編集、BlockBench連携まで、すべてCursor上で完結させるためのガイドです。

## 🚀 クイックスタート

### 最も簡単な方法（完全自動化）

```bash
npm run workflow "赤い剣、金色の柄" sword 16 --launch
```

これだけで以下が自動実行されます：
1. ✅ テクスチャ生成
2. ✅ モデルJSON生成
3. ✅ BlockBenchプロジェクト生成
4. ✅ テクスチャ統合
5. ✅ BlockBench起動

## 📋 必要な設定

### 1. 依存関係のインストール

```bash
npm install
```

### 2. OpenAI API Keyの設定（オプション、AI生成を使用する場合）

`.env`ファイルを作成：

```bash
cp .env.example .env
```

`.env`ファイルを編集して、OpenAI API Keyを設定：

```
OPENAI_API_KEY=your_api_key_here
```

**注意**: API Keyがない場合でも、プロシージャル生成（簡易版）が使用されます。

## 🎨 使用方法

### 方法1: 完全自動化ワークフロー（推奨）

```bash
npm run workflow "説明" <アイテム名> [サイズ] [オプション]
```

**例:**
```bash
# 基本的な使用
npm run workflow "青い魔法の杖" magic_staff 16

# AI生成を無効化（プロシージャル生成を使用）
npm run workflow "緑の剣" sword 16 --no-ai

# 自動でBlockBenchを起動
npm run workflow "金のアイテム" gold_item 16 --launch
```

### 方法2: ステップごとに実行

#### ステップ1: テクスチャ生成

```bash
npm run generate "説明" <アイテム名> [サイズ] [--no-ai]
```

**例:**
```bash
npm run generate "赤い剣" sword 16
```

#### ステップ2: テクスチャ編集（オプション）

```bash
npm run edit <テクスチャパス> <コマンド> <値>
```

**利用可能なコマンド:**
- `resize <サイズ>` - リサイズ
- `brightness <値>` - 明度調整（-100 ～ 100）
- `contrast <値>` - コントラスト調整（-100 ～ 100）
- `color <#RRGGBB>` - 色を適用
- `filter <フィルター名>` - フィルター適用（grayscale, sepia, vintage）

**例:**
```bash
npm run edit resourcepack/assets/minecraft/textures/item/sword.png brightness 20
npm run edit resourcepack/assets/minecraft/textures/item/sword.png color #FF0000
```

#### ステップ3: BlockBenchプロジェクト生成

```bash
npm run project create <アイテム名> [テクスチャパス] [サイズ]
```

**例:**
```bash
npm run project create sword resourcepack/assets/minecraft/textures/item/sword.png 16
```

#### ステップ4: テクスチャをプロジェクトに統合

```bash
npm run project integrate <プロジェクトパス> <テクスチャパス>
```

**例:**
```bash
npm run project integrate blockbench/sword.bbmodel resourcepack/assets/minecraft/textures/item/sword.png
```

## 📝 使用例

### 例1: シンプルなアイテム作成

```bash
# 完全自動化
npm run workflow "青い宝石" blue_gem 16 --launch
```

### 例2: カスタム編集付き

```bash
# 1. テクスチャ生成
npm run generate "金属の盾" shield 32

# 2. 明度を調整
npm run edit resourcepack/assets/minecraft/textures/item/shield.png brightness 15

# 3. BlockBenchプロジェクト作成
npm run project create shield resourcepack/assets/minecraft/textures/item/shield_final.png 32

# 4. BlockBenchを起動
npm run launch blockbench/shield.bbmodel
```

### 例3: AI生成を使用

```bash
# OpenAI API Keyを設定済みの場合
npm run workflow "ファンタジー風の魔法の杖、木製の柄に青い宝石" magic_staff 32 --launch
```

## 🎯 ワークフローの詳細

### 完全自動化ワークフローの処理内容

1. **テクスチャ生成**
   - テキスト説明からテクスチャを生成
   - AI生成（OpenAI DALL-E）またはプロシージャル生成
   - `resourcepack/assets/minecraft/textures/item/` に保存

2. **モデルJSON生成**
   - Minecraft用のモデルJSONを自動生成
   - `resourcepack/assets/minecraft/models/item/` に保存

3. **BlockBenchプロジェクト生成**
   - `.bbmodel`ファイルを自動生成
   - テクスチャをBase64エンコードして埋め込み
   - `blockbench/` に保存

4. **テクスチャ統合**
   - 生成したテクスチャをBlockBenchプロジェクトに統合

5. **BlockBench起動**（`--launch`オプション時）
   - 生成したプロジェクトを自動で開く

## 🔧 カスタマイズ

### テクスチャ編集オプション

`scripts/complete-workflow.js`を編集して、デフォルトの編集オプションを設定できます：

```javascript
completeWorkflow({
  description: "説明",
  itemName: "item_name",
  textureSize: 16,
  useAI: true,
  editOptions: {
    brightness: 10,      // 明度を10%上げる
    contrast: 5,         // コントラストを5%上げる
    resize: 16          // 16×16にリサイズ
  },
  autoLaunch: true
});
```

### プロシージャル生成のカスタマイズ

`scripts/texture-generator.js`の`generateProceduralTexture`関数を編集して、生成ロジックをカスタマイズできます。

## ⚠️ 注意事項

1. **OpenAI API Key**
   - AI生成を使用する場合は、API Keyが必要です
   - API Keyがない場合、プロシージャル生成（簡易版）が使用されます
   - API使用には料金がかかります

2. **テクスチャサイズ**
   - Minecraftの標準は16×16です
   - 32×32や64×64も使用可能ですが、リソースパックのサイズが大きくなります

3. **BlockBenchプロジェクト**
   - 生成された`.bbmodel`ファイルはBlockBenchで直接開けます
   - テクスチャはBase64エンコードされて埋め込まれています

## 🐛 トラブルシューティング

### AI生成が失敗する

- `.env`ファイルに`OPENAI_API_KEY`が正しく設定されているか確認
- API Keyが有効か確認
- ネットワーク接続を確認
- 失敗時は自動的にプロシージャル生成にフォールバックします

### テクスチャが表示されない

- テクスチャファイルのパスが正しいか確認
- BlockBenchプロジェクトでテクスチャが正しく統合されているか確認
- リソースパックが正しく適用されているか確認

### BlockBenchが起動しない

- BlockBenchがインストールされているか確認
- 環境変数`BLOCKBENCH_PATH`が設定されているか確認
- `scripts/launch-blockbench.bat`を直接実行してみる

## 📚 次のステップ

1. ✅ テクスチャを生成
2. ✅ BlockBenchでモデルを調整（必要に応じて）
3. ✅ リソースパックをMinecraftに適用
4. ✅ ゲーム内で確認

詳細は各スクリプトのコメントを参照してください。
