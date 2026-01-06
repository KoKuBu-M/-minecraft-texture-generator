@echo off
chcp 65001 >nul
echo 🔧 Gitユーザー情報を設定します
echo.

set /p GIT_NAME="GitHubのユーザー名（または表示名）を入力してください: "
if "%GIT_NAME%"=="" (
    echo エラー: ユーザー名が必要です。
    pause
    exit /b 1
)

set /p GIT_EMAIL="GitHubのメールアドレスを入力してください: "
if "%GIT_EMAIL%"=="" (
    echo エラー: メールアドレスが必要です。
    pause
    exit /b 1
)

echo.
echo Gitユーザー情報を設定中...
git config --global user.name "%GIT_NAME%"
git config --global user.email "%GIT_EMAIL%"

echo.
echo ✅ Gitユーザー情報を設定しました！
echo    名前: %GIT_NAME%
echo    メール: %GIT_EMAIL%
echo.

REM 設定を確認
echo 現在の設定:
git config --global user.name
git config --global user.email
echo.

pause
