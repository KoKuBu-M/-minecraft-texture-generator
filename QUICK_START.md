# クイックスタートガイド

## BlockBenchを起動する

### 最も簡単な方法

```bash
scripts\launch-blockbench.bat
```

これでBlockBenchが起動します！

## 必要な操作

BlockBenchが起動したら、以下の手順で作業を進めてください:

### 1. 新規プロジェクトの作成

1. BlockBenchのメニューから:
   - **[ファイル] → [新規プロジェクト] → [Java Block/Item]**

2. プロジェクト設定:
   - **プロジェクト名**: 任意の名前（例: `my_custom_item`）
   - **テクスチャサイズ**: `16×16`（推奨）

### 2. モデルの作成

1. **キューブを追加**:
   - 左側のツールバーから「キューブを追加」ボタンをクリック
   - または、キーボードショートカットを使用

2. **キューブの調整**:
   - サイズ、位置、回転を調整
   - 複数のキューブを追加して複雑な形状を作成可能

### 3. テクスチャの作成

1. **ペイントタブに移動**:
   - 上部のタブから「ペイント」をクリック

2. **新規テクスチャを作成**:
   - 「新規作成」ボタンをクリック
   - テクスチャ名を入力
   - 解像度を設定（通常は16×16）

3. **描画**:
   - ブラシツールで色を塗る
   - バケツツールで塗りつぶし
   - スポイトツールで色を選択

### 4. 保存

1. **プロジェクトを保存**:
   - **[ファイル] → [保存]**
   - `blockbench/アイテム名.bbmodel` に保存

### 5. エクスポート

1. **モデルとテクスチャをエクスポート**:
   - **[ファイル] → [エクスポート] → [Java Block/Item]**

2. **ファイルの配置**:
   - **モデルファイル**（.json）:
     ```
     resourcepack/assets/minecraft/models/item/アイテム名.json
     ```
   - **テクスチャファイル**（.png）:
     ```
     resourcepack/assets/minecraft/textures/item/アイテム名.png
     ```

## 便利なコマンド

### 新規プロジェクトのセットアップ

```bash
# プロジェクトテンプレートを作成
scripts\quick-setup.bat
```

### 既存プロジェクトを開く

```bash
# 最新のプロジェクトを自動検出
scripts\launch-blockbench.bat

# 特定のプロジェクトを開く
scripts\launch-blockbench.bat blockbench\my_item.bbmodel
```

### ファイル監視（自動配置）

```bash
# Node.jsが必要
npm install
npm run watch
```

## トラブルシューティング

### BlockBenchが起動しない

1. BlockBenchがインストールされているか確認
2. 環境変数を設定:
   ```cmd
   set BLOCKBENCH_PATH=C:\Program Files\Blockbench\Blockbench.exe
   ```

### ファイルが見つからない

- BlockBenchのデフォルトエクスポート先（通常はダウンロードフォルダ）を確認
- 手動で `resourcepack` フォルダにコピー

## 次のステップ

1. ✅ BlockBenchを起動
2. ✅ モデルとテクスチャを作成
3. ✅ エクスポート
4. ✅ リソースパックをMinecraftに適用

詳細は `BLOCKBENCH_OPERATIONS.md` を参照してください。
