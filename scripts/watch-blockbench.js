/**
 * BlockBenchファイルの変更を監視し、自動的に処理するスクリプト
 */

import chokidar from 'chokidar';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { organizeExportedFiles, showProjectInfo } from './blockbench-helper.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const blockbenchDir = path.join(projectRoot, 'blockbench');
const resourcepackDir = path.join(projectRoot, 'resourcepack');

// BlockBenchのデフォルトエクスポート先（ユーザーのダウンロードフォルダなど）
// 必要に応じて変更してください
const defaultExportPath = path.join(process.env.USERPROFILE || process.env.HOME, 'Downloads');

console.log('🔍 BlockBenchファイル監視を開始しました...\n');
console.log(`監視ディレクトリ: ${blockbenchDir}`);
console.log(`エクスポート元: ${defaultExportPath}\n`);

// BlockBenchプロジェクトファイル（.bbmodel）を監視
const watcher = chokidar.watch([
  path.join(blockbenchDir, '**/*.bbmodel'),
  path.join(blockbenchDir, '**/*.bbmodel.json')
], {
  ignored: /(^|[\/\\])\../, // 隠しファイルを無視
  persistent: true,
  ignoreInitial: false
});

watcher
  .on('add', filePath => {
    console.log(`📁 新しいプロジェクトファイルを検出: ${path.basename(filePath)}`);
    showProjectInfo(filePath);
  })
  .on('change', filePath => {
    console.log(`🔄 プロジェクトファイルが更新されました: ${path.basename(filePath)}`);
    showProjectInfo(filePath);
  })
  .on('error', error => {
    console.error(`❌ エラーが発生しました: ${error}`);
  });

// エクスポートされたファイルを監視（ダウンロードフォルダなど）
const exportWatcher = chokidar.watch([
  path.join(defaultExportPath, '*.json'),
  path.join(defaultExportPath, '*.png')
], {
  ignored: /(^|[\/\\])\../,
  persistent: true,
  ignoreInitial: false
});

exportWatcher
  .on('add', filePath => {
    const fileName = path.basename(filePath);
    console.log(`📥 新しいエクスポートファイルを検出: ${fileName}`);
    
    // 少し待ってから処理（ファイルが完全に書き込まれるまで）
    setTimeout(() => {
      organizeExportedFiles(path.dirname(filePath), resourcepackDir);
    }, 500);
  })
  .on('error', error => {
    console.error(`❌ エクスポート監視エラー: ${error}`);
  });

console.log('監視中... (Ctrl+C で終了)\n');

// クリーンアップ
process.on('SIGINT', () => {
  console.log('\n\n監視を終了します...');
  watcher.close();
  exportWatcher.close();
  process.exit(0);
});
