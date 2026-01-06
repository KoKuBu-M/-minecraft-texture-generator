/**
 * BlockBenchを起動するスクリプト
 */

import { spawn, exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import os from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * BlockBenchのインストール場所を検索
 */
function findBlockbenchPath() {
  const platform = os.platform();
  const possiblePaths = [];

  if (platform === 'win32') {
    // Windowsの一般的なインストール場所
    const userProfile = process.env.USERPROFILE || process.env.HOME;
    possiblePaths.push(
      path.join(userProfile, 'AppData', 'Local', 'Programs', 'blockbench', 'Blockbench.exe'),
      path.join(userProfile, 'AppData', 'Local', 'Programs', 'Blockbench', 'Blockbench.exe'),
      'C:\\Program Files\\Blockbench\\Blockbench.exe',
      'C:\\Program Files (x86)\\Blockbench\\Blockbench.exe',
      path.join(process.env.LOCALAPPDATA, 'Programs', 'blockbench', 'Blockbench.exe')
    );
  } else if (platform === 'darwin') {
    // macOS
    possiblePaths.push(
      '/Applications/Blockbench.app/Contents/MacOS/Blockbench',
      path.join(process.env.HOME, 'Applications', 'Blockbench.app', 'Contents', 'MacOS', 'Blockbench')
    );
  } else {
    // Linux
    possiblePaths.push(
      '/usr/bin/blockbench',
      '/usr/local/bin/blockbench',
      path.join(process.env.HOME, '.local', 'bin', 'blockbench')
    );
  }

  // 環境変数から検索
  if (process.env.BLOCKBENCH_PATH) {
    possiblePaths.unshift(process.env.BLOCKBENCH_PATH);
  }

  for (const blockbenchPath of possiblePaths) {
    if (fs.existsSync(blockbenchPath)) {
      return blockbenchPath;
    }
  }

  return null;
}

/**
 * BlockBenchを起動
 */
export function launchBlockbench(projectPath = null) {
  const blockbenchPath = findBlockbenchPath();

  if (!blockbenchPath) {
    console.error('❌ BlockBenchが見つかりません。');
    console.log('\n以下のいずれかの方法でBlockBenchのパスを設定してください:');
    console.log('1. 環境変数 BLOCKBENCH_PATH を設定');
    console.log('2. scripts/blockbench-config.json にパスを記述');
    console.log('\n一般的なインストール場所:');
    if (os.platform() === 'win32') {
      console.log('  - %LOCALAPPDATA%\\Programs\\blockbench\\Blockbench.exe');
      console.log('  - C:\\Program Files\\Blockbench\\Blockbench.exe');
    }
    return false;
  }

  console.log(`🚀 BlockBenchを起動します: ${blockbenchPath}`);

  const args = [];
  if (projectPath && fs.existsSync(projectPath)) {
    args.push(projectPath);
    console.log(`📁 プロジェクトを開きます: ${projectPath}`);
  }

  try {
    if (os.platform() === 'win32') {
      // Windowsの場合
      spawn(blockbenchPath, args, {
        detached: true,
        stdio: 'ignore'
      }).unref();
    } else {
      // macOS/Linuxの場合
      spawn(blockbenchPath, args, {
        detached: true,
        stdio: 'ignore'
      }).unref();
    }

    console.log('✅ BlockBenchを起動しました！');
    return true;
  } catch (error) {
    console.error(`❌ 起動に失敗しました: ${error.message}`);
    return false;
  }
}

/**
 * 最新のプロジェクトファイルを検索
 */
function findLatestProject() {
  const blockbenchDir = path.join(projectRoot, 'blockbench');
  if (!fs.existsSync(blockbenchDir)) {
    return null;
  }

  const files = fs.readdirSync(blockbenchDir, { recursive: true })
    .filter(file => file.endsWith('.bbmodel') || file.endsWith('.bbmodel.json'))
    .map(file => ({
      path: path.join(blockbenchDir, file),
      mtime: fs.statSync(path.join(blockbenchDir, file)).mtime
    }))
    .sort((a, b) => b.mtime - a.mtime);

  return files.length > 0 ? files[0].path : null;
}

// コマンドライン実行時
if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  let projectPath = null;

  if (args.length > 0) {
    projectPath = path.resolve(args[0]);
  } else {
    // 最新のプロジェクトを開く
    projectPath = findLatestProject();
    if (projectPath) {
      console.log(`📂 最新のプロジェクトを検出: ${path.basename(projectPath)}`);
    }
  }

  launchBlockbench(projectPath);
}
