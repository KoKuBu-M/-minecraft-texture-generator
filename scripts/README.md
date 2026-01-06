# BlockBench連携スクリプト

Cursor上でBlockBenchのワークフローを管理・自動化するためのスクリプト集です。

## セットアップ

```bash
npm install
```

## 利用可能なスクリプト

### 1. `npm run setup`
新しいBlockBenchプロジェクトのセットアップを行います。
- アイテム名、テクスチャサイズなどの情報を入力
- モデルファイルのテンプレートを生成
- BlockBenchでの作業手順を表示

### 2. `npm run watch`
BlockBenchファイルの変更を監視します。
- `.bbmodel`ファイルの変更を検出
- エクスポートされたファイルを自動的に適切な場所に配置
- プロジェクト情報を表示

### 3. `npm run export`
既存のBlockBenchプロジェクトからモデルファイルを自動生成します。
- `blockbench/`フォルダ内の`.bbmodel`ファイルを検索
- 各プロジェクトからモデルJSONを生成
- `resourcepack/`に適切に配置

## 使用方法

### 基本的なワークフロー

1. **新規プロジェクトのセットアップ**
   ```bash
   npm run setup
   ```
   プロンプトに従って情報を入力します。

2. **BlockBenchで作業**
   - BlockBenchを起動
   - セットアップで指定した設定でプロジェクトを作成
   - モデルとテクスチャを作成

3. **ファイル監視（オプション）**
   ```bash
   npm run export
   ```
   または、`npm run watch`で自動監視を開始

4. **エクスポート**
   - BlockBenchからモデルとテクスチャをエクスポート
   - スクリプトが自動的に適切な場所に配置（watchモードの場合）

## ファイル構造

```
blockbench/
  ├── *.bbmodel          # BlockBenchプロジェクトファイル
  └── *.info.json        # プロジェクト情報

resourcepack/
  ├── assets/
  │   └── minecraft/
  │       ├── models/item/    # モデルJSONファイル
  │       └── textures/item/  # テクスチャPNGファイル
```

## カスタマイズ

### エクスポート先の変更

`scripts/watch-blockbench.js`の`defaultExportPath`を変更することで、BlockBenchのデフォルトエクスポート先を指定できます。

```javascript
const defaultExportPath = 'C:\\Users\\YourName\\Downloads';
```

## トラブルシューティング

### ファイルが自動配置されない
- BlockBenchのエクスポート先を確認
- `watch-blockbench.js`の`defaultExportPath`を正しく設定

### プロジェクトファイルが読み込めない
- `.bbmodel`ファイルが正しいJSON形式か確認
- BlockBenchで一度保存し直してみる
