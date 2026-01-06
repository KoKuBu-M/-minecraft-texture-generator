# BlockBench操作ガイド

Cursor上からローカルのBlockBenchを操作するためのガイドです。

## 起動方法

### 方法1: バッチファイル（Windows、推奨）

```bash
scripts\launch-blockbench.bat
```

または、プロジェクトファイルを指定して開く:

```bash
scripts\launch-blockbench.bat blockbench\my_item.bbmodel
```

### 方法2: Node.jsスクリプト

```bash
npm run launch
# または
npm run blockbench
```

### 方法3: 直接実行

```bash
node scripts/launch-blockbench.js
```

## 新規プロジェクトの作成

### クイックスタート

```bash
# Node.jsがインストールされている場合
npm run bb:new my_item 16

# または、バッチファイルでセットアップ
scripts\quick-setup.bat
```

### 手動での作成手順

1. **BlockBenchを起動**
   ```bash
   scripts\launch-blockbench.bat
   ```

2. **BlockBenchでの操作**
   - [ファイル] → [新規プロジェクト] → [Java Block/Item]
   - プロジェクト名を入力
   - テクスチャサイズを選択（通常は16×16）

3. **モデルの作成**
   - 左側のツールバーから「キューブを追加」をクリック
   - キューブのサイズ、位置、回転を調整
   - 複数のキューブを追加して形状を作成

4. **テクスチャの作成**
   - 上部の「ペイント」タブをクリック
   - 「新規作成」をクリック
   - テクスチャ名と解像度を設定
   - ペイントツールで描画

5. **保存**
   - [ファイル] → [保存]
   - `blockbench/アイテム名.bbmodel` に保存

6. **エクスポート**
   - [ファイル] → [エクスポート] → [Java Block/Item]
   - モデル: `resourcepack/assets/minecraft/models/item/アイテム名.json`
   - テクスチャ: `resourcepack/assets/minecraft/textures/item/アイテム名.png`

## 既存プロジェクトを開く

```bash
# 最新のプロジェクトを自動検出して開く
scripts\launch-blockbench.bat

# 特定のプロジェクトを開く
scripts\launch-blockbench.bat blockbench\my_item.bbmodel

# Node.jsスクリプトの場合
npm run bb:open blockbench/my_item.bbmodel
```

## BlockBenchのパス設定

BlockBenchが自動検出されない場合、以下のいずれかの方法でパスを設定できます:

### 方法1: 環境変数（推奨）

**PowerShell:**
```powershell
$env:BLOCKBENCH_PATH = "C:\Program Files\Blockbench\Blockbench.exe"
```

**コマンドプロンプト:**
```cmd
set BLOCKBENCH_PATH=C:\Program Files\Blockbench\Blockbench.exe
```

**永続的に設定（PowerShell）:**
```powershell
[System.Environment]::SetEnvironmentVariable('BLOCKBENCH_PATH', 'C:\Program Files\Blockbench\Blockbench.exe', 'User')
```

### 方法2: 設定ファイル

`scripts/blockbench-config.json` を編集:

```json
{
  "blockbench_path": "C:\\Program Files\\Blockbench\\Blockbench.exe"
}
```

## 一般的なBlockBenchのインストール場所

### Windows
- `%LOCALAPPDATA%\Programs\blockbench\Blockbench.exe`
- `C:\Program Files\Blockbench\Blockbench.exe`
- `C:\Program Files (x86)\Blockbench\Blockbench.exe`

### macOS
- `/Applications/Blockbench.app/Contents/MacOS/Blockbench`

### Linux
- `/usr/bin/blockbench`
- `/usr/local/bin/blockbench`
- `~/.local/bin/blockbench`

## ワークフロー例

### 例1: 新しいアイテムを作成

```bash
# 1. プロジェクトをセットアップ
scripts\quick-setup.bat
# アイテム名とテクスチャサイズを入力

# 2. BlockBenchを起動
scripts\launch-blockbench.bat

# 3. BlockBenchでモデルとテクスチャを作成
# （手動操作）

# 4. エクスポート
# BlockBench: [ファイル] → [エクスポート] → [Java Block/Item]
```

### 例2: 既存プロジェクトを編集

```bash
# 最新のプロジェクトを開く
scripts\launch-blockbench.bat

# または、特定のプロジェクトを開く
scripts\launch-blockbench.bat blockbench\my_item.bbmodel
```

## トラブルシューティング

### BlockBenchが見つからない

1. BlockBenchがインストールされているか確認
2. インストール場所を確認
3. 環境変数 `BLOCKBENCH_PATH` を設定
4. または `scripts/blockbench-config.json` を編集

### プロジェクトが開けない

- `.bbmodel` ファイルが正しい形式か確認
- BlockBenchで一度保存し直してみる
- ファイルパスに日本語や特殊文字が含まれていないか確認

### エクスポートしたファイルが見つからない

- BlockBenchのデフォルトエクスポート先を確認（通常はダウンロードフォルダ）
- `npm run watch` で自動監視を有効化

## 次のステップ

1. BlockBenchを起動: `scripts\launch-blockbench.bat`
2. 新規プロジェクトを作成
3. モデルとテクスチャを作成
4. エクスポートしてリソースパックに配置
5. Minecraftで確認
