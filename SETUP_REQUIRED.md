# セットアップに必要な操作

完全自動化ワークフローを使用するために必要な設定です。

## 1. 依存関係のインストール

```bash
npm install
```

これにより以下のパッケージがインストールされます：
- `sharp` - 画像処理
- `canvas` - 画像描画・編集
- `openai` - AI画像生成（オプション）
- `chokidar` - ファイル監視
- `dotenv` - 環境変数管理

## 2. OpenAI API Keyの設定（オプション）

AI画像生成を使用する場合のみ必要です。

### 手順

1. `.env`ファイルをプロジェクトルートに作成
2. 以下の内容を記述：

```
OPENAI_API_KEY=your_api_key_here
```

3. OpenAI API Keyを取得：
   - https://platform.openai.com/api-keys にアクセス
   - アカウントを作成（またはログイン）
   - API Keyを生成
   - `.env`ファイルに貼り付け

**注意事項:**
- API Keyは秘密情報です。`.env`ファイルをGitにコミットしないでください
- `.gitignore`に`.env`が含まれているか確認してください
- API使用には料金がかかります（画像1枚あたり約$0.04）

### API Keyがない場合

API Keyが設定されていない場合、自動的にプロシージャル生成（簡易版）が使用されます。
- 色やパターンは説明から推測されます
- 無料で使用できます
- より詳細なテクスチャにはAI生成を推奨します

## 3. BlockBenchのインストール（オプション）

BlockBenchを自動起動する場合のみ必要です。

### インストール

1. https://www.blockbench.net/ からダウンロード
2. インストール

### パス設定（自動検出されない場合）

環境変数を設定：

**PowerShell:**
```powershell
$env:BLOCKBENCH_PATH = "C:\Program Files\Blockbench\Blockbench.exe"
```

**コマンドプロンプト:**
```cmd
set BLOCKBENCH_PATH=C:\Program Files\Blockbench\Blockbench.exe
```

## 4. 動作確認

### テスト実行

```bash
# プロシージャル生成でテスト
npm run workflow "青い宝石" test_gem 16

# AI生成でテスト（API Key設定済みの場合）
npm run workflow "赤い剣" test_sword 16
```

### 確認項目

- ✅ テクスチャが `resourcepack/assets/minecraft/textures/item/` に生成されている
- ✅ モデルJSONが `resourcepack/assets/minecraft/models/item/` に生成されている
- ✅ BlockBenchプロジェクトが `blockbench/` に生成されている

## トラブルシューティング

### npm installが失敗する

- Node.jsがインストールされているか確認: `node --version`
- npmがインストールされているか確認: `npm --version`
- ネットワーク接続を確認

### 画像処理ライブラリのインストールエラー

**Windows:**
- Visual Studio Build Toolsが必要な場合があります
- または、`npm install --global windows-build-tools`

**macOS:**
- Xcode Command Line Toolsが必要: `xcode-select --install`

**Linux:**
- 必要なパッケージをインストール:
  ```bash
  sudo apt-get install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev
  ```

### OpenAI APIエラー

- API Keyが正しく設定されているか確認
- API Keyが有効か確認（https://platform.openai.com/api-keys）
- アカウントにクレジットが残っているか確認
- ネットワーク接続を確認

## 次のステップ

セットアップが完了したら、`AUTOMATION_GUIDE.md`を参照して使用方法を確認してください。
