/**
 * BlockBench連携ヘルパースクリプト
 * BlockBenchのプロジェクトファイルを管理し、エクスポートを自動化します
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * BlockBenchプロジェクトファイルを解析
 */
export function parseBlockbenchProject(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const project = JSON.parse(content);
    return project;
  } catch (error) {
    console.error(`プロジェクトファイルの読み込みに失敗: ${error.message}`);
    return null;
  }
}

/**
 * エクスポートされたファイルを適切な場所に配置
 */
export function organizeExportedFiles(sourceDir, targetDir) {
  const resourcepackDir = path.join(projectRoot, 'resourcepack');
  
  if (!fs.existsSync(sourceDir)) {
    console.log(`ソースディレクトリが見つかりません: ${sourceDir}`);
    return;
  }

  const files = fs.readdirSync(sourceDir);
  
  files.forEach(file => {
    const sourcePath = path.join(sourceDir, file);
    const stat = fs.statSync(sourcePath);
    
    if (stat.isFile()) {
      let targetPath;
      
      // ファイル拡張子で判定
      if (file.endsWith('.json') && file.includes('model')) {
        // モデルファイル
        targetPath = path.join(resourcepackDir, 'assets', 'minecraft', 'models', 'item', file);
      } else if (file.endsWith('.png')) {
        // テクスチャファイル
        targetPath = path.join(resourcepackDir, 'assets', 'minecraft', 'textures', 'item', file);
      } else {
        // その他のファイルはblockbenchフォルダに
        targetPath = path.join(projectRoot, 'blockbench', file);
      }
      
      // ディレクトリが存在しない場合は作成
      const targetDir = path.dirname(targetPath);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      
      // ファイルをコピー
      fs.copyFileSync(sourcePath, targetPath);
      console.log(`✓ ${file} を ${targetPath} に配置しました`);
    }
  });
}

/**
 * プロジェクト情報を表示
 */
export function showProjectInfo(projectPath) {
  const project = parseBlockbenchProject(projectPath);
  if (!project) return;
  
  console.log('\n=== BlockBench プロジェクト情報 ===');
  console.log(`名前: ${project.name || '不明'}`);
  console.log(`タイプ: ${project.type || '不明'}`);
  console.log(`テクスチャサイズ: ${project.texture_width || '?'}×${project.texture_height || '?'}`);
  console.log(`要素数: ${project.elements?.length || 0}`);
  console.log('===================================\n');
}
