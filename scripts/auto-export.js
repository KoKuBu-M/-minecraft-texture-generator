/**
 * BlockBenchプロジェクトから自動的にファイルをエクスポート・配置するスクリプト
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseBlockbenchProject, organizeExportedFiles } from './blockbench-helper.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const blockbenchDir = path.join(projectRoot, 'blockbench');
const resourcepackDir = path.join(projectRoot, 'resourcepack');

/**
 * BlockBenchプロジェクトファイルを検索
 */
function findBlockbenchProjects() {
  if (!fs.existsSync(blockbenchDir)) {
    console.log('blockbenchディレクトリが見つかりません。');
    return [];
  }

  const files = fs.readdirSync(blockbenchDir, { recursive: true });
  return files
    .filter(file => file.endsWith('.bbmodel') || file.endsWith('.bbmodel.json'))
    .map(file => path.join(blockbenchDir, file));
}

/**
 * プロジェクトからモデルJSONを生成
 */
function generateModelJson(project, itemName) {
  const textureName = project.textures?.[0]?.name || itemName;
  
  return {
    parent: "item/generated",
    textures: {
      layer0: `item/${textureName}`
    }
  };
}

/**
 * メイン処理
 */
function main() {
  console.log('🔧 BlockBenchプロジェクトの自動エクスポート処理を開始...\n');

  const projects = findBlockbenchProjects();
  
  if (projects.length === 0) {
    console.log('BlockBenchプロジェクトファイルが見つかりません。');
    console.log(`blockbenchディレクトリに .bbmodel ファイルを配置してください: ${blockbenchDir}`);
    return;
  }

  console.log(`${projects.length}個のプロジェクトファイルを検出しました。\n`);

  projects.forEach(projectPath => {
    console.log(`処理中: ${path.basename(projectPath)}`);
    
    const project = parseBlockbenchProject(projectPath);
    if (!project) {
      console.log('  ❌ プロジェクトの読み込みに失敗しました。\n');
      return;
    }

    const itemName = project.name || path.basename(projectPath, path.extname(projectPath));
    const modelJson = generateModelJson(project, itemName);
    
    // モデルJSONを保存
    const modelPath = path.join(resourcepackDir, 'assets', 'minecraft', 'models', 'item', `${itemName}.json`);
    const modelDir = path.dirname(modelPath);
    
    if (!fs.existsSync(modelDir)) {
      fs.mkdirSync(modelDir, { recursive: true });
    }
    
    fs.writeFileSync(modelPath, JSON.stringify(modelJson, null, 2));
    console.log(`  ✓ モデルファイルを作成: ${modelPath}`);
    
    // テクスチャファイルがあればコピー
    if (project.textures && project.textures.length > 0) {
      project.textures.forEach((texture, index) => {
        // テクスチャのパスを確認（実際のファイルパスが必要）
        console.log(`  ℹ テクスチャ "${texture.name}" が見つかりました`);
        console.log(`    テクスチャファイルは手動で配置するか、BlockBenchからエクスポートしてください。`);
      });
    }
    
    console.log('');
  });

  console.log('✅ 処理が完了しました。');
  console.log(`\n次のステップ:`);
  console.log(`1. BlockBenchでテクスチャをエクスポート`);
  console.log(`2. エクスポートしたテクスチャを ${path.join(resourcepackDir, 'assets', 'minecraft', 'textures', 'item')} に配置`);
  console.log(`3. リソースパックをMinecraftに適用`);
}

main();
