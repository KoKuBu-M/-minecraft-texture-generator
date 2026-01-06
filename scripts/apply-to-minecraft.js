/**
 * リソースパックをMinecraftに自動適用するスクリプト
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';
import os from 'os';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * Minecraftのresourcepacksフォルダのパスを取得
 */
function getMinecraftResourcepacksPath() {
  const platform = os.platform();
  const userProfile = process.env.USERPROFILE || process.env.HOME;

  if (platform === 'win32') {
    // Windows
    const possiblePaths = [
      path.join(userProfile, 'AppData', 'Roaming', '.minecraft', 'resourcepacks'),
      path.join(userProfile, 'AppData', 'Roaming', '.minecraft', 'resourcepacks'),
    ];
    
    for (const possiblePath of possiblePaths) {
      if (fs.existsSync(path.dirname(possiblePath))) {
        return possiblePath;
      }
    }
  } else if (platform === 'darwin') {
    // macOS
    return path.join(userProfile, 'Library', 'Application Support', 'minecraft', 'resourcepacks');
  } else {
    // Linux
    return path.join(userProfile, '.minecraft', 'resourcepacks');
  }

  return null;
}

/**
 * リソースパックをMinecraftにコピー
 */
export function applyResourcePack(packName = 'cursor-texture-pack') {
  const resourcepackDir = path.join(projectRoot, 'resourcepack');
  const minecraftResourcepacksDir = getMinecraftResourcepacksPath();

  if (!minecraftResourcepacksDir) {
    throw new Error('Minecraftのresourcepacksフォルダが見つかりません。Minecraftがインストールされているか確認してください。');
  }

  if (!fs.existsSync(resourcepackDir)) {
    throw new Error(`リソースパックフォルダが見つかりません: ${resourcepackDir}`);
  }

  // resourcepacksフォルダが存在しない場合は作成
  if (!fs.existsSync(minecraftResourcepacksDir)) {
    fs.mkdirSync(minecraftResourcepacksDir, { recursive: true });
  }

  const targetPath = path.join(minecraftResourcepacksDir, packName);

  // 既存のパックを削除（上書き）
  if (fs.existsSync(targetPath)) {
    console.log(`既存のリソースパックを削除中: ${targetPath}`);
    fs.rmSync(targetPath, { recursive: true, force: true });
  }

  // リソースパックをコピー
  console.log(`リソースパックをコピー中...`);
  console.log(`  元: ${resourcepackDir}`);
  console.log(`  先: ${targetPath}`);

  copyDirectory(resourcepackDir, targetPath);

  console.log(`✅ リソースパックを適用しました: ${targetPath}`);
  return targetPath;
}

/**
 * ディレクトリを再帰的にコピー
 */
function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

/**
 * Minecraftを起動
 */
export function launchMinecraft() {
  const platform = os.platform();
  const userProfile = process.env.USERPROFILE || process.env.HOME;

  let minecraftPath = null;

  if (platform === 'win32') {
    // Windows - Minecraft Launcher
    const possiblePaths = [
      path.join(process.env.LOCALAPPDATA, 'Programs', 'minecraft-launcher', 'Minecraft Launcher.exe'),
      path.join(process.env.PROGRAMFILES, 'Minecraft Launcher', 'Minecraft Launcher.exe'),
      path.join(process.env['PROGRAMFILES(X86)'], 'Minecraft Launcher', 'Minecraft Launcher.exe'),
      'C:\\Program Files\\Minecraft Launcher\\Minecraft Launcher.exe',
      'C:\\Program Files (x86)\\Minecraft Launcher\\Minecraft Launcher.exe',
    ];

    for (const possiblePath of possiblePaths) {
      if (fs.existsSync(possiblePath)) {
        minecraftPath = possiblePath;
        break;
      }
    }

    // 環境変数から取得
    if (!minecraftPath && process.env.MINECRAFT_PATH) {
      minecraftPath = process.env.MINECRAFT_PATH;
    }
  } else if (platform === 'darwin') {
    // macOS
    minecraftPath = '/Applications/Minecraft.app/Contents/MacOS/launcher';
  } else {
    // Linux
    minecraftPath = 'minecraft-launcher';
  }

  if (!minecraftPath) {
    console.warn('⚠️ Minecraftのパスが見つかりません。手動で起動してください。');
    console.log('Minecraftを起動して、リソースパックを有効化してください:');
    console.log('  オプション → リソースパック → 作成したパックを有効化');
    return false;
  }

  console.log(`🚀 Minecraftを起動します: ${minecraftPath}`);

  try {
    if (platform === 'win32') {
      spawn(minecraftPath, [], {
        detached: true,
        stdio: 'ignore'
      }).unref();
    } else {
      spawn(minecraftPath, [], {
        detached: true,
        stdio: 'ignore'
      }).unref();
    }

    console.log('✅ Minecraftを起動しました！');
    console.log('リソースパックを有効化してください:');
    console.log('  オプション → リソースパック → 作成したパックを有効化');
    return true;
  } catch (error) {
    console.error(`❌ Minecraftの起動に失敗しました: ${error.message}`);
    return false;
  }
}

// コマンドライン実行時
const isMainModule = process.argv[1] && (
  import.meta.url === `file://${path.resolve(process.argv[1])}` || 
  import.meta.url.replace(/\\/g, '/') === `file:///${process.argv[1].replace(/\\/g, '/')}` ||
  import.meta.url.includes(path.basename(process.argv[1]))
);

if (isMainModule) {
  const packName = process.argv[2] || 'cursor-texture-pack';
  const shouldLaunch = process.argv.includes('--launch');

  try {
    applyResourcePack(packName);
    
    if (shouldLaunch) {
      console.log('');
      launchMinecraft();
    } else {
      console.log('');
      console.log('Minecraftを起動して、リソースパックを有効化してください:');
      console.log('  オプション → リソースパック → 作成したパックを有効化');
      console.log('');
      console.log('自動起動する場合: node scripts/apply-to-minecraft.js <パック名> --launch');
    }
  } catch (error) {
    console.error('❌ エラー:', error.message);
    process.exit(1);
  }
}
