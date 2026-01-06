/**
 * BlockBenchの操作を支援するコマンド集
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { launchBlockbench } from './launch-blockbench.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * 新しいプロジェクトを作成するためのガイドを表示
 */
export function createNewProjectGuide(itemName, textureSize = 16) {
  console.log('\n📝 BlockBenchでの新規プロジェクト作成手順:\n');
  console.log('1. BlockBenchが起動したら、以下の手順を実行してください:');
  console.log('   - メニュー: [ファイル] → [新規プロジェクト] → [Java Block/Item]');
  console.log(`   - プロジェクト名: ${itemName}`);
  console.log(`   - テクスチャサイズ: ${textureSize}×${textureSize}`);
  console.log('\n2. モデルの作成:');
  console.log('   - 左側のツールバーから「キューブを追加」をクリック');
  console.log('   - キューブのサイズ、位置、回転を調整');
  console.log('\n3. テクスチャの作成:');
  console.log('   - 上部の「ペイント」タブをクリック');
  console.log('   - 「新規作成」をクリック');
  console.log(`   - テクスチャ名: ${itemName}`);
  console.log(`   - 解像度: ${textureSize}×${textureSize}`);
  console.log('   - ペイントツールで描画');
  console.log('\n4. 保存:');
  console.log(`   - [ファイル] → [保存] → blockbench/${itemName}.bbmodel`);
  console.log('\n5. エクスポート:');
  console.log('   - [ファイル] → [エクスポート] → [Java Block/Item]');
  console.log(`   - モデル: resourcepack/assets/minecraft/models/item/${itemName}.json`);
  console.log(`   - テクスチャ: resourcepack/assets/minecraft/textures/item/${itemName}.png`);
  console.log('');
}

/**
 * プロジェクトテンプレートを作成
 */
export function createProjectTemplate(itemName, textureSize = 16) {
  const blockbenchDir = path.join(projectRoot, 'blockbench');
  if (!fs.existsSync(blockbenchDir)) {
    fs.mkdirSync(blockbenchDir, { recursive: true });
  }

  // モデルJSONテンプレート
  const modelPath = path.join(projectRoot, 'resourcepack', 'assets', 'minecraft', 'models', 'item', `${itemName}.json`);
  const modelDir = path.dirname(modelPath);
  if (!fs.existsSync(modelDir)) {
    fs.mkdirSync(modelDir, { recursive: true });
  }

  const modelJson = {
    parent: "item/generated",
    textures: {
      layer0: `item/${itemName}`
    }
  };

  fs.writeFileSync(modelPath, JSON.stringify(modelJson, null, 2));
  console.log(`✓ モデルテンプレートを作成: ${modelPath}`);

  // プロジェクト情報ファイル
  const infoPath = path.join(blockbenchDir, `${itemName}.info.json`);
  const info = {
    name: itemName,
    textureSize: textureSize,
    modelPath: modelPath,
    createdAt: new Date().toISOString()
  };

  fs.writeFileSync(infoPath, JSON.stringify(info, null, 2));
  console.log(`✓ プロジェクト情報を作成: ${infoPath}`);

  return { modelPath, infoPath };
}

/**
 * コマンドライン実行
 */
if (import.meta.url === `file://${process.argv[1]}`) {
  const command = process.argv[2];
  const args = process.argv.slice(3);

  switch (command) {
    case 'new':
    case 'create':
      const itemName = args[0] || 'new_item';
      const textureSize = parseInt(args[1]) || 16;
      createProjectTemplate(itemName, textureSize);
      createNewProjectGuide(itemName, textureSize);
      launchBlockbench();
      break;

    case 'open':
      const projectPath = args[0];
      launchBlockbench(projectPath);
      break;

    case 'launch':
    default:
      launchBlockbench();
      break;
  }
}
