/**
 * テクスチャを編集するスクリプト
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * テクスチャをリサイズ
 */
export async function resizeTexture(texturePath, newSize) {
  const outputPath = texturePath.replace(/\.png$/, `_${newSize}x${newSize}.png`);
  
  await sharp(texturePath)
    .resize(newSize, newSize, {
      kernel: sharp.kernel.lanczos3,
      fit: 'fill'
    })
    .png()
    .toFile(outputPath);

  return outputPath;
}

/**
 * テクスチャの明度を調整
 */
export async function adjustBrightness(texturePath, brightness) {
  // brightness: -100 から 100
  const outputPath = texturePath.replace(/\.png$/, '_adjusted.png');
  
  await sharp(texturePath)
    .modulate({
      brightness: 1 + (brightness / 100)
    })
    .png()
    .toFile(outputPath);

  return outputPath;
}

/**
 * テクスチャのコントラストを調整
 */
export async function adjustContrast(texturePath, contrast) {
  // contrast: -100 から 100
  const outputPath = texturePath.replace(/\.png$/, '_contrast.png');
  
  await sharp(texturePath)
    .modulate({
      saturation: 1,
      brightness: 1,
      hue: 0
    })
    .linear(contrast / 100, -(128 * contrast / 100) + 128)
    .png()
    .toFile(outputPath);

  return outputPath;
}

/**
 * テクスチャに色を適用
 */
export async function applyColor(texturePath, color) {
  // color: '#RRGGBB' 形式
  const outputPath = texturePath.replace(/\.png$/, '_colored.png');
  
  const [r, g, b] = [
    parseInt(color.slice(1, 3), 16),
    parseInt(color.slice(3, 5), 16),
    parseInt(color.slice(5, 7), 16)
  ];

  await sharp(texturePath)
    .tint({ r, g, b })
    .png()
    .toFile(outputPath);

  return outputPath;
}

/**
 * テクスチャにフィルターを適用
 */
export async function applyFilter(texturePath, filterName) {
  const outputPath = texturePath.replace(/\.png$/, `_${filterName}.png`);
  
  let pipeline = sharp(texturePath);

  switch (filterName) {
    case 'grayscale':
      pipeline = pipeline.greyscale();
      break;
    case 'sepia':
      pipeline = pipeline.modulate({
        saturation: 0.5,
        brightness: 1.1
      }).tint({ r: 255, g: 240, b: 192 });
      break;
    case 'vintage':
      pipeline = pipeline.modulate({
        saturation: 0.7,
        brightness: 0.9
      });
      break;
    default:
      throw new Error(`不明なフィルター: ${filterName}`);
  }

  await pipeline.png().toFile(outputPath);
  return outputPath;
}

/**
 * 複数の編集を一括適用
 */
export async function editTexture(texturePath, options = {}) {
  let pipeline = sharp(texturePath);

  if (options.resize) {
    pipeline = pipeline.resize(options.resize, options.resize, {
      kernel: sharp.kernel.lanczos3,
      fit: 'fill'
    });
  }

  if (options.brightness !== undefined) {
    pipeline = pipeline.modulate({
      brightness: 1 + (options.brightness / 100)
    });
  }

  if (options.contrast !== undefined) {
    pipeline = pipeline.linear(options.contrast / 100, -(128 * options.contrast / 100) + 128);
  }

  if (options.color) {
    const [r, g, b] = [
      parseInt(options.color.slice(1, 3), 16),
      parseInt(options.color.slice(3, 5), 16),
      parseInt(options.color.slice(5, 7), 16)
    ];
    pipeline = pipeline.tint({ r, g, b });
  }

  if (options.filter) {
    switch (options.filter) {
      case 'grayscale':
        pipeline = pipeline.greyscale();
        break;
      case 'sepia':
        pipeline = pipeline.modulate({
          saturation: 0.5,
          brightness: 1.1
        }).tint({ r: 255, g: 240, b: 192 });
        break;
    }
  }

  const outputPath = options.output || texturePath.replace(/\.png$/, '_edited.png');
  await pipeline.png().toFile(outputPath);
  
  return outputPath;
}

// コマンドライン実行時
if (import.meta.url === `file://${process.argv[1]}`) {
  const texturePath = process.argv[2];
  const command = process.argv[3];
  const value = process.argv[4];

  if (!texturePath || !fs.existsSync(texturePath)) {
    console.error('テクスチャファイルが見つかりません');
    process.exit(1);
  }

  let result;
  switch (command) {
    case 'resize':
      result = await resizeTexture(texturePath, parseInt(value));
      break;
    case 'brightness':
      result = await adjustBrightness(texturePath, parseInt(value));
      break;
    case 'contrast':
      result = await adjustContrast(texturePath, parseInt(value));
      break;
    case 'color':
      result = await applyColor(texturePath, value);
      break;
    case 'filter':
      result = await applyFilter(texturePath, value);
      break;
    default:
      console.error('使用方法: node texture-editor.js <テクスチャパス> <コマンド> <値>');
      console.error('コマンド: resize, brightness, contrast, color, filter');
      process.exit(1);
  }

  console.log(`✅ 編集完了: ${result}`);
}
