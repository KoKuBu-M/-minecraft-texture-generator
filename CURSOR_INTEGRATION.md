# CursorとBlockBenchの連携ガイド

このプロジェクトでは、Cursor上でBlockBenchの操作を効率化するための複数の方法を提供しています。

## 連携方法

### 方法1: ブラウザ版BlockBenchとの連携（推奨）

Cursorのブラウザ連携機能を使用して、BlockBenchのウェブ版を直接操作できます。

#### セットアップ手順

1. **BlockBenchウェブ版を開く**
   ```
   https://web.blockbench.net/
   ```

2. **Cursorでブラウザ連携を有効化**
   - Cursorの設定でブラウザ連携機能を有効にする
   - または、Cursor上で「ブラウザでBlockBenchを開く」と指示

#### 使用例

Cursor上で以下のような自然言語での指示が可能です：

- 「BlockBenchで新しいアイテムプロジェクトを作成して、名前は`my_sword`にして」
- 「テクスチャサイズを16×16に設定して」
- 「キューブを追加して、サイズを調整して」
- 「テクスチャを描画して、赤色で塗って」
- 「モデルをJava形式でエクスポートして」

### 方法2: ファイル監視による自動化

BlockBenchでエクスポートしたファイルを自動的に適切な場所に配置します。

#### セットアップ

```bash
# Node.jsが必要です
npm install
```

#### 使用方法

```bash
# ファイル監視を開始（バックグラウンドで実行）
npm run watch
```

このコマンドを実行すると：
- BlockBenchプロジェクトファイル（`.bbmodel`）の変更を監視
- エクスポートされたファイルを自動検出
- 適切なディレクトリに自動配置

### 方法3: 手動セットアップスクリプト

Node.jsがインストールされていない場合でも使用できます。

#### Windows

```bash
scripts\quick-setup.bat
```

#### Node.jsがインストールされている場合

```bash
npm run setup
```

## ワークフロー例

### 基本的なワークフロー

1. **プロジェクトのセットアップ**
   ```bash
   npm run setup
   # または
   scripts\quick-setup.bat
   ```

2. **BlockBenchで作業**
   - デスクトップ版またはウェブ版でモデルとテクスチャを作成
   - エクスポート

3. **自動配置（watchモード使用時）**
   - エクスポートしたファイルが自動的に配置される

4. **手動配置（watchモード未使用時）**
   - モデル: `resourcepack/assets/minecraft/models/item/`
   - テクスチャ: `resourcepack/assets/minecraft/textures/item/`

### Cursorでの操作例

#### 例1: ブラウザ版BlockBenchで新規プロジェクト作成

Cursor上で：
```
ブラウザでBlockBenchを開いて、新しいアイテムプロジェクトを作成して。
名前は「magic_staff」、テクスチャサイズは32×32にして。
```

#### 例2: 既存プロジェクトの管理

Cursor上で：
```
blockbenchフォルダにあるプロジェクトファイルを確認して、
モデルファイルを自動生成して。
```

## トラブルシューティング

### ブラウザ連携が動作しない

- Cursorのブラウザ連携機能が有効になっているか確認
- ブラウザでBlockBenchのウェブ版が正しく開けているか確認
- ブラウザの拡張機能やポップアップブロッカーを確認

### ファイルが自動配置されない

- `watch-blockbench.js`の`defaultExportPath`を確認
- BlockBenchのエクスポート先を確認
- ファイルの権限を確認

### Node.js関連のエラー

- Node.jsがインストールされているか確認: `node --version`
- npmがインストールされているか確認: `npm --version`
- 依存関係を再インストール: `npm install`

## 次のステップ

1. **ブラウザ版BlockBenchを試す**
   - https://web.blockbench.net/ にアクセス
   - Cursorで操作を試してみる

2. **自動化スクリプトを設定**
   - `npm install` で依存関係をインストール
   - `npm run watch` で監視を開始

3. **カスタマイズ**
   - スクリプトを編集して、自分のワークフローに合わせる
