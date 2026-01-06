/**
 * 新しいBlockBenchプロジェクトのセットアップスクリプト
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  console.log('🎨 新しいBlockBenchプロジェクトのセットアップ\n');

  const itemName = await question('アイテム名を入力してください: ');
  if (!itemName) {
    console.log('アイテム名が必要です。');
    rl.close();
    return;
  }

  const textureSize = await question('テクスチャサイズ (16/32/64) [16]: ') || '16';
  const description = await question('説明 (オプション): ') || 'カスタムアイテム';

  // モデルJSONを作成
  const modelJson = {
    parent: "item/generated",
    textures: {
      layer0: `item/${itemName}`
    }
  };

  // ファイルを保存
  const modelPath = path.join(projectRoot, 'resourcepack', 'assets', 'minecraft', 'models', 'item', `${itemName}.json`);
  const modelDir = path.dirname(modelPath);
  
  if (!fs.existsSync(modelDir)) {
    fs.mkdirSync(modelDir, { recursive: true });
  }

  fs.writeFileSync(modelPath, JSON.stringify(modelJson, null, 2));
  console.log(`\n✓ モデルファイルを作成: ${modelPath}`);

  // BlockBenchプロジェクト用のテンプレート情報を保存
  const templateInfo = {
    name: itemName,
    textureSize: parseInt(textureSize),
    description: description,
    createdAt: new Date().toISOString()
  };

  const infoPath = path.join(projectRoot, 'blockbench', `${itemName}.info.json`);
  fs.writeFileSync(infoPath, JSON.stringify(templateInfo, null, 2));
  console.log(`✓ プロジェクト情報を保存: ${infoPath}`);

  console.log(`\n📝 BlockBenchでの作業手順:`);
  console.log(`1. BlockBenchを起動`);
  console.log(`2. 新規プロジェクト → Java Block/Item`);
  console.log(`3. プロジェクト名: ${itemName}`);
  console.log(`4. テクスチャサイズ: ${textureSize}×${textureSize}`);
  console.log(`5. モデルとテクスチャを作成`);
  console.log(`6. エクスポート → Java Block/Item`);
  console.log(`7. テクスチャを ${path.join(projectRoot, 'resourcepack', 'assets', 'minecraft', 'textures', 'item')} に保存`);

  rl.close();
}

main();
