/**
 * GitHubリポジトリのセットアップを支援するスクリプト
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * Gitがインストールされているか確認
 */
function checkGitInstalled() {
  try {
    execSync('git --version', { stdio: 'ignore' });
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Gitリポジトリが初期化されているか確認
 */
function isGitInitialized() {
  return fs.existsSync(path.join(projectRoot, '.git'));
}

/**
 * Gitリポジトリを初期化
 */
function initGit() {
  if (isGitInitialized()) {
    console.log('ℹ️ Gitリポジトリは既に初期化されています。');
    return true;
  }

  try {
    execSync('git init', { cwd: projectRoot, stdio: 'inherit' });
    console.log('✅ Gitリポジトリを初期化しました。');
    return true;
  } catch (error) {
    console.error('❌ Gitの初期化に失敗しました:', error.message);
    return false;
  }
}

/**
 * 初期コミットを作成
 */
function createInitialCommit() {
  try {
    execSync('git add .', { cwd: projectRoot, stdio: 'inherit' });
    execSync('git commit -m "Initial commit: Minecraft texture generator with BlockBench integration"', 
      { cwd: projectRoot, stdio: 'inherit' });
    console.log('✅ 初期コミットを作成しました。');
    return true;
  } catch (error) {
    console.error('❌ コミットの作成に失敗しました:', error.message);
    return false;
  }
}

/**
 * メイン処理
 */
function main() {
  console.log('🔧 GitHubセットアップを開始します...\n');

  // Gitのインストール確認
  if (!checkGitInstalled()) {
    console.error('❌ Gitがインストールされていません。');
    console.log('\n以下の手順でGitをインストールしてください:');
    console.log('1. https://git-scm.com/download/win にアクセス');
    console.log('2. ダウンロードしたインストーラーを実行');
    console.log('3. インストール後、Cursorのターミナルを再起動');
    console.log('4. 再度このスクリプトを実行');
    process.exit(1);
  }

  console.log('✅ Gitがインストールされています。\n');

  // Gitリポジトリの初期化
  if (!isGitInitialized()) {
    console.log('📦 Gitリポジトリを初期化中...');
    if (!initGit()) {
      process.exit(1);
    }
  }

  // 変更があるか確認
  try {
    const status = execSync('git status --porcelain', { 
      cwd: projectRoot, 
      encoding: 'utf-8' 
    });
    
    if (status.trim()) {
      console.log('\n📝 変更を検出しました。コミットを作成します...');
      createInitialCommit();
    } else {
      console.log('ℹ️ コミットする変更がありません。');
    }
  } catch (error) {
    // コミットがない場合
    console.log('\n📝 初期コミットを作成します...');
    createInitialCommit();
  }

  console.log('\n✅ セットアップが完了しました！\n');
  console.log('次のステップ:');
  console.log('1. GitHubでリポジトリを作成: https://github.com/new');
  console.log('2. 以下のコマンドで接続:');
  console.log('   git remote add origin https://github.com/your-username/repo-name.git');
  console.log('   git branch -M main');
  console.log('   git push -u origin main');
  console.log('\n詳細は GITHUB_SETUP.md を参照してください。');
}

main();
