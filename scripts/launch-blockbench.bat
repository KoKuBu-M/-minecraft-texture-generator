@echo off
chcp 65001 >nul
echo 🚀 BlockBenchを起動します...
echo.

REM BlockBenchの一般的なインストール場所を検索
set BLOCKBENCH_PATH=

REM 環境変数から取得
if defined BLOCKBENCH_PATH (
    goto :launch
)

REM 一般的なインストール場所を確認
if exist "%LOCALAPPDATA%\Programs\blockbench\Blockbench.exe" (
    set BLOCKBENCH_PATH=%LOCALAPPDATA%\Programs\blockbench\Blockbench.exe
    goto :launch
)

if exist "%LOCALAPPDATA%\Programs\Blockbench\Blockbench.exe" (
    set BLOCKBENCH_PATH=%LOCALAPPDATA%\Programs\Blockbench\Blockbench.exe
    goto :launch
)

if exist "C:\Program Files\Blockbench\Blockbench.exe" (
    set BLOCKBENCH_PATH=C:\Program Files\Blockbench\Blockbench.exe
    goto :launch
)

if exist "C:\Program Files (x86)\Blockbench\Blockbench.exe" (
    set BLOCKBENCH_PATH=C:\Program Files (x86)\Blockbench\Blockbench.exe
    goto :launch
)

REM 見つからない場合
echo ❌ BlockBenchが見つかりません。
echo.
echo BlockBenchのインストール場所を確認してください。
echo または、環境変数 BLOCKBENCH_PATH を設定してください。
echo.
echo 例: set BLOCKBENCH_PATH=C:\Program Files\Blockbench\Blockbench.exe
echo.
pause
exit /b 1

:launch
echo BlockBenchのパス: %BLOCKBENCH_PATH%
echo.

REM プロジェクトファイルが指定されているか確認
if "%~1"=="" (
    REM 最新のプロジェクトを検索
    if exist "..\blockbench\*.bbmodel" (
        for /f "delims=" %%f in ('dir /b /o-d "..\blockbench\*.bbmodel" 2^>nul') do (
            set PROJECT_PATH=..\blockbench\%%f
            goto :open_project
        )
    )
    if exist "..\blockbench\*.bbmodel.json" (
        for /f "delims=" %%f in ('dir /b /o-d "..\blockbench\*.bbmodel.json" 2^>nul') do (
            set PROJECT_PATH=..\blockbench\%%f
            goto :open_project
        )
    )
    start "" "%BLOCKBENCH_PATH%"
) else (
    set PROJECT_PATH=%~1
    :open_project
    if defined PROJECT_PATH (
        echo 📁 プロジェクトを開きます: %PROJECT_PATH%
        start "" "%BLOCKBENCH_PATH%" "%PROJECT_PATH%"
    ) else (
        start "" "%BLOCKBENCH_PATH%"
    )
)

echo ✅ BlockBenchを起動しました！
echo.
echo BlockBenchで作業を開始できます。
echo 作業が終わったら、エクスポートしたファイルを以下に配置してください:
echo   - モデル: resourcepack\assets\minecraft\models\item\
echo   - テクスチャ: resourcepack\assets\minecraft\textures\item\
echo.
