@echo off
chcp 65001 >nul
echo 🎨 BlockBenchプロジェクトのクイックセットアップ
echo.

set /p ITEM_NAME="アイテム名を入力してください: "
if "%ITEM_NAME%"=="" (
    echo エラー: アイテム名が必要です。
    pause
    exit /b 1
)

set /p TEXTURE_SIZE="テクスチャサイズ (16/32/64) [16]: "
if "%TEXTURE_SIZE%"=="" set TEXTURE_SIZE=16

echo.
echo プロジェクト情報:
echo   アイテム名: %ITEM_NAME%
echo   テクスチャサイズ: %TEXTURE_SIZE%×%TEXTURE_SIZE%
echo.

REM モデルJSONを作成
set MODEL_DIR=..\resourcepack\assets\minecraft\models\item
if not exist "%MODEL_DIR%" mkdir "%MODEL_DIR%"

set MODEL_FILE=%MODEL_DIR%\%ITEM_NAME%.json

(
echo {
echo   "parent": "item/generated",
echo   "textures": {
echo     "layer0": "item/%ITEM_NAME%"
echo   }
echo }
) > "%MODEL_FILE%"

echo ✓ モデルファイルを作成: %MODEL_FILE%
echo.
echo 📝 BlockBenchでの作業手順:
echo   1. BlockBenchを起動
echo   2. 新規プロジェクト → Java Block/Item
echo   3. プロジェクト名: %ITEM_NAME%
echo   4. テクスチャサイズ: %TEXTURE_SIZE%×%TEXTURE_SIZE%
echo   5. モデルとテクスチャを作成
echo   6. エクスポート → Java Block/Item
echo   7. テクスチャを resourcepack\assets\minecraft\textures\item に保存
echo.
pause
