/**
 * 完全自動化ワークフロー
 * テキスト説明 → テクスチャ生成 → 編集 → BlockBenchプロジェクト作成 → 統合
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateTexture } from './texture-generator.js';
import { editTexture } from './texture-editor.js';
import { generateBlockbenchProject, saveBlockbenchProject, integrateTextureIntoProject } from './blockbench-project-generator.js';
import { launchBlockbench } from './launch-blockbench.js';
import { applyResourcePack, launchMinecraft } from './apply-to-minecraft.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * 完全自動化ワークフロー
 */
export async function completeWorkflow(options) {
  const {
    description,
    itemName,
    textureSize = 16,
    useAI = true,
    editOptions = {},
    autoLaunch = false,
    applyToMinecraft = false,
    launchMinecraft = false,
    packName = 'cursor-texture-pack'
  } = options;

  console.log('🚀 完全自動化ワークフローを開始します\n');
  console.log('📝 入力情報:');
  console.log(`   説明: ${description}`);
  console.log(`   アイテム名: ${itemName}`);
  console.log(`   テクスチャサイズ: ${textureSize}×${textureSize}`);
  console.log(`   AI生成: ${useAI ? '有効' : '無効'}\n`);

  try {
    // ステップ1: テクスチャ生成
    console.log('📸 ステップ1: テクスチャを生成中...');
    const texturePath = await generateTexture(description, itemName, textureSize, useAI);
    console.log(`✅ テクスチャ生成完了: ${texturePath}\n`);

    // ステップ2: テクスチャ編集（オプション）
    let finalTexturePath = texturePath;
    if (Object.keys(editOptions).length > 0) {
      console.log('🎨 ステップ2: テクスチャを編集中...');
      finalTexturePath = await editTexture(texturePath, {
        ...editOptions,
        output: texturePath.replace(/\.png$/, '_final.png')
      });
      console.log(`✅ テクスチャ編集完了: ${finalTexturePath}\n`);
    }

    // ステップ3: モデルJSON生成
    console.log('📄 ステップ3: モデルJSONを生成中...');
    const modelDir = path.join(projectRoot, 'resourcepack', 'assets', 'minecraft', 'models', 'item');
    if (!fs.existsSync(modelDir)) {
      fs.mkdirSync(modelDir, { recursive: true });
    }

    const modelJson = {
      parent: "item/generated",
      textures: {
        layer0: `item/${itemName}`
      }
    };

    const modelPath = path.join(modelDir, `${itemName}.json`);
    fs.writeFileSync(modelPath, JSON.stringify(modelJson, null, 2));
    console.log(`✅ モデルJSON生成完了: ${modelPath}\n`);

    // ステップ4: BlockBenchプロジェクト生成
    console.log('🎯 ステップ4: BlockBenchプロジェクトを生成中...');
    const project = generateBlockbenchProject(itemName, finalTexturePath, textureSize);
    const projectPath = path.join(projectRoot, 'blockbench', `${itemName}.bbmodel`);
    saveBlockbenchProject(project, projectPath);
    console.log(`✅ BlockBenchプロジェクト生成完了: ${projectPath}\n`);

    // ステップ5: テクスチャをプロジェクトに統合
    console.log('🔗 ステップ5: テクスチャをプロジェクトに統合中...');
    integrateTextureIntoProject(projectPath, finalTexturePath);
    console.log(`✅ テクスチャ統合完了\n`);

    // ステップ6: BlockBenchを起動（オプション）
    if (autoLaunch && !options.applyToMinecraft) {
      console.log('🚀 ステップ6: BlockBenchを起動中...');
      launchBlockbench(projectPath);
      console.log(`✅ BlockBench起動完了\n`);
    }

    // ステップ7: Minecraftに適用（オプション）
    if (options.applyToMinecraft) {
      console.log('🎮 ステップ7: リソースパックをMinecraftに適用中...');
      const packName = options.packName || 'cursor-texture-pack';
      applyResourcePack(packName);
      
      if (options.launchMinecraft) {
        console.log('🚀 ステップ8: Minecraftを起動中...');
        const mcModule = await import('./apply-to-minecraft.js');
        mcModule.launchMinecraft();
      } else {
        console.log('\nMinecraftを起動して、リソースパックを有効化してください:');
        console.log('  オプション → リソースパック → 作成したパックを有効化');
      }
      console.log('');
    }

    console.log('🎉 すべての処理が完了しました！\n');
    console.log('📁 生成されたファイル:');
    console.log(`   - テクスチャ: ${finalTexturePath}`);
    console.log(`   - モデル: ${modelPath}`);
    console.log(`   - BlockBenchプロジェクト: ${projectPath}\n`);

    return {
      texturePath: finalTexturePath,
      modelPath,
      projectPath
    };

  } catch (error) {
    console.error('❌ エラーが発生しました:', error);
    throw error;
  }
}

// コマンドライン実行時
const isMainModule = import.meta.url === `file://${path.resolve(process.argv[1])}` || 
                     import.meta.url.replace(/\\/g, '/') === `file:///${process.argv[1].replace(/\\/g, '/')}` ||
                     process.argv[1] && import.meta.url.includes(path.basename(process.argv[1]));

if (isMainModule) {
  const description = process.argv[2];
  const itemName = process.argv[3];
  const textureSize = parseInt(process.argv[4]) || 16;
  const useAI = process.argv.includes('--no-ai') ? false : true;
  const autoLaunch = process.argv.includes('--launch') && !process.argv.includes('--apply');
  const applyToMinecraft = process.argv.includes('--apply');
  const launchMinecraft = process.argv.includes('--launch-minecraft');

  if (!description || !itemName) {
    console.error('使用方法: node complete-workflow.js "説明" <アイテム名> [サイズ] [--no-ai] [--launch]');
    console.error('');
    console.error('例:');
    console.error('  node complete-workflow.js "赤い剣、金色の柄" sword 16 --launch');
    process.exit(1);
  }

  completeWorkflow({
    description,
    itemName,
    textureSize,
    useAI,
    autoLaunch,
    applyToMinecraft,
    launchMinecraft,
    packName: 'cursor-texture-pack'
  })
    .then(() => {
      console.log('✅ 完了！');
    })
    .catch(error => {
      console.error('❌ エラー:', error);
      process.exit(1);
    });
}
