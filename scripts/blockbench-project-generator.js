/**
 * BlockBenchプロジェクトファイル（.bbmodel）を自動生成するスクリプト
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * BlockBenchプロジェクトファイルを生成
 */
export function generateBlockbenchProject(itemName, texturePath, textureSize = 16, options = {}) {
  const project = {
    meta: {
      format_version: "1.20.0",
      model_format: "java_block",
      box_uv: false
    },
    name: itemName,
    texture_size: [textureSize, textureSize],
    textures: [],
    elements: [],
    outliner: [],
    display: {
      thirdperson_righthand: {
        rotation: [75, 45, 0],
        translation: [0, 2.5, 0],
        scale: [0.375, 0.375, 0.375]
      },
      thirdperson_lefthand: {
        rotation: [75, 45, 0],
        translation: [0, 2.5, 0],
        scale: [0.375, 0.375, 0.375]
      },
      firstperson_righthand: {
        rotation: [0, 45, 0],
        translation: [0, 0, 0],
        scale: [0.40, 0.40, 0.40]
      },
      firstperson_lefthand: {
        rotation: [0, 225, 0],
        translation: [0, 0, 0],
        scale: [0.40, 0.40, 0.40]
      },
      gui: {
        rotation: [30, 225, 0],
        translation: [0, 0, 0],
        scale: [0.625, 0.625, 0.625]
      },
      ground: {
        rotation: [0, 0, 0],
        translation: [0, 3, 0],
        scale: [0.25, 0.25, 0.25]
      },
      fixed: {
        rotation: [0, 0, 0],
        translation: [0, 0, 0],
        scale: [0.5, 0.5, 0.5]
      }
    },
    animations: []
  };

  // テクスチャを追加
  if (texturePath && fs.existsSync(texturePath)) {
    // テクスチャをBase64エンコード
    const textureBuffer = fs.readFileSync(texturePath);
    const textureBase64 = textureBuffer.toString('base64');
    
    project.textures.push({
      name: itemName,
      id: itemName,
      path: texturePath,
      relative_path: path.relative(projectRoot, texturePath),
      source: `data:image/png;base64,${textureBase64}`
    });
  }

  // デフォルトのキューブ要素を追加
  const cubeSize = options.cubeSize || textureSize;
  const element = {
    name: "cube",
    from: [0, 0, 0],
    to: [cubeSize, cubeSize, cubeSize],
    rotation: [0, 0, 0],
    faces: {
      north: { uv: [0, 0, cubeSize, cubeSize], texture: `#${itemName}` },
      south: { uv: [0, 0, cubeSize, cubeSize], texture: `#${itemName}` },
      east: { uv: [0, 0, cubeSize, cubeSize], texture: `#${itemName}` },
      west: { uv: [0, 0, cubeSize, cubeSize], texture: `#${itemName}` },
      up: { uv: [0, 0, cubeSize, cubeSize], texture: `#${itemName}` },
      down: { uv: [0, 0, cubeSize, cubeSize], texture: `#${itemName}` }
    }
  };

  project.elements.push(element);
  project.outliner.push({
    name: "cube",
    type: "cube"
  });

  return project;
}

/**
 * プロジェクトファイルを保存
 */
export function saveBlockbenchProject(project, outputPath) {
  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(outputPath, JSON.stringify(project, null, 2));
  return outputPath;
}

/**
 * テクスチャをプロジェクトに統合
 */
export function integrateTextureIntoProject(projectPath, texturePath) {
  if (!fs.existsSync(projectPath)) {
    throw new Error(`プロジェクトファイルが見つかりません: ${projectPath}`);
  }

  const project = JSON.parse(fs.readFileSync(projectPath, 'utf-8'));
  
  // テクスチャをBase64エンコード
  const textureBuffer = fs.readFileSync(texturePath);
  const textureBase64 = textureBuffer.toString('base64');
  const textureName = path.basename(texturePath, '.png');

  // 既存のテクスチャを更新または追加
  const existingTextureIndex = project.textures.findIndex(t => t.name === textureName);
  
  const textureData = {
    name: textureName,
    id: textureName,
    path: texturePath,
    relative_path: path.relative(path.dirname(projectPath), texturePath),
    source: `data:image/png;base64,${textureBase64}`
  };

  if (existingTextureIndex >= 0) {
    project.textures[existingTextureIndex] = textureData;
  } else {
    project.textures.push(textureData);
  }

  // 要素のテクスチャ参照を更新
  project.elements.forEach(element => {
    if (element.faces) {
      Object.keys(element.faces).forEach(face => {
        element.faces[face].texture = `#${textureName}`;
      });
    }
  });

  fs.writeFileSync(projectPath, JSON.stringify(project, null, 2));
  return projectPath;
}

// コマンドライン実行時
if (import.meta.url === `file://${process.argv[1]}`) {
  const command = process.argv[2];
  const itemName = process.argv[3];
  const texturePath = process.argv[4];
  const textureSize = parseInt(process.argv[5]) || 16;

  if (command === 'create') {
    if (!itemName) {
      console.error('使用方法: node blockbench-project-generator.js create <アイテム名> [テクスチャパス] [サイズ]');
      process.exit(1);
    }

    const project = generateBlockbenchProject(itemName, texturePath, textureSize);
    const outputPath = path.join(projectRoot, 'blockbench', `${itemName}.bbmodel`);
    saveBlockbenchProject(project, outputPath);
    console.log(`✅ BlockBenchプロジェクトを作成: ${outputPath}`);
  } else if (command === 'integrate') {
    if (!texturePath) {
      console.error('使用方法: node blockbench-project-generator.js integrate <プロジェクトパス> <テクスチャパス>');
      process.exit(1);
    }

    const projectPath = itemName; // この場合はitemNameがプロジェクトパス
    integrateTextureIntoProject(projectPath, texturePath);
    console.log(`✅ テクスチャを統合: ${projectPath}`);
  } else {
    console.error('使用方法:');
    console.error('  作成: node blockbench-project-generator.js create <アイテム名> [テクスチャパス] [サイズ]');
    console.error('  統合: node blockbench-project-generator.js integrate <プロジェクトパス> <テクスチャパス>');
    process.exit(1);
  }
}
