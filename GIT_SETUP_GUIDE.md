# Git設定ガイド

## 問題: スクリプトの実行が無効になっている

Cursorのターミナルでnpmコマンドを実行すると「スクリプトの実行が無効になっている」というエラーが出る場合の対処法です。

## 解決方法

### 方法1: バッチファイルを使用（推奨、Windows）

PowerShellの実行ポリシーの問題を回避するため、バッチファイルを使用します：

```bash
scripts\setup-git-user.bat
```

このバッチファイルを実行すると、対話的にGitユーザー情報を設定できます。

### 方法2: 直接gitコマンドで設定

ターミナルで以下のコマンドを直接実行してください：

```bash
git config --global user.name "your-username"
git config --global user.email "your-email@example.com"
```

**例:**
```bash
git config --global user.name "kokom"
git config --global user.email "your-email@example.com"
```

### 方法3: PowerShellの実行ポリシーを変更（管理者権限が必要）

1. **管理者としてPowerShellを開く**
   - Windowsキーを押す
   - 「PowerShell」と入力
   - 「Windows PowerShell」を右クリック
   - 「管理者として実行」を選択

2. **実行ポリシーを変更**
   ```powershell
   Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```

3. **確認**
   ```powershell
   Get-ExecutionPolicy
   ```

## 設定の確認

設定後、以下のコマンドで確認できます：

```bash
git config --global user.name
git config --global user.email
```

## 次のステップ

Gitユーザー情報を設定したら、初期コミットを作成します：

```bash
git add .
git commit -m "Initial commit: Minecraft texture generator with BlockBench integration"
```

## トラブルシューティング

### npmコマンドが実行できない

npmスクリプトの代わりに、直接nodeコマンドを使用できます：

```bash
# npm run setup-git の代わりに
node scripts/setup-git-user.js

# npm run setup-github の代わりに
node scripts/setup-github.js
```

### バッチファイルが実行できない

1. ファイルのパスを確認
2. ファイル名にスペースがないか確認
3. 管理者権限で実行してみる
