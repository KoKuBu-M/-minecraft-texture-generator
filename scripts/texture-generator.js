/**
 * テキスト説明からテクスチャを生成するスクリプト
 * 複数の方法をサポート: OpenAI DALL-E, Replicate, またはローカル生成
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';
import dotenv from 'dotenv';

// canvasはオプション（インストールできない場合がある）
let canvas = null;
try {
  const canvasModule = await import('canvas');
  canvas = canvasModule;
} catch (e) {
  // canvasが利用できない場合は警告のみ（sharpで代替可能）
}

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

/**
 * OpenAI DALL-Eを使用してテクスチャを生成
 */
export async function generateWithOpenAI(description, itemName, textureSize = 16) {
  const openai = await import('openai').then(m => new m.default({
    apiKey: process.env.OPENAI_API_KEY
  }));

  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY環境変数が設定されていません');
  }

  const prompt = `Minecraft item texture, ${description}, pixel art style, ${textureSize}x${textureSize} pixels, square format, game asset, clean edges, no background`;

  try {
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: prompt,
      size: "1024x1024",
      quality: "standard",
      n: 1,
    });

    const imageUrl = response.data[0].url;
    
    // 画像をダウンロード
    const imageResponse = await fetch(imageUrl);
    const imageBuffer = await imageResponse.arrayBuffer();
    
    // テクスチャサイズにリサイズ
    const resized = await sharp(Buffer.from(imageBuffer))
      .resize(textureSize, textureSize, {
        kernel: sharp.kernel.lanczos3,
        fit: 'fill'
      })
      .png()
      .toBuffer();

    return resized;
  } catch (error) {
    console.error('OpenAI API エラー:', error);
    throw error;
  }
}

/**
 * シンプルなプロシージャル生成（AI APIがない場合のフォールバック）
 */
export async function generateProceduralTexture(description, itemName, textureSize = 16) {
  // canvasが利用できない場合は、sharpでシンプルなテクスチャを生成
  if (!canvas) {
    return await generateSimpleTextureWithSharp(description, itemName, textureSize);
  }

  const canvasObj = canvas.createCanvas(textureSize, textureSize);
  const ctx = canvasObj.getContext('2d');

  // 説明から色を推測（簡易版）
  const colors = extractColorsFromDescription(description);
  
  // グラデーション背景
  const gradient = ctx.createLinearGradient(0, 0, textureSize, textureSize);
  gradient.addColorStop(0, colors.primary);
  gradient.addColorStop(1, colors.secondary);
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, textureSize, textureSize);

  // パターンを追加
  if (description.includes('金属') || description.includes('metal')) {
    addMetalPattern(ctx, textureSize);
  } else if (description.includes('木') || description.includes('wood')) {
    addWoodPattern(ctx, textureSize);
  } else if (description.includes('石') || description.includes('stone')) {
    addStonePattern(ctx, textureSize);
  }

  return canvasObj.toBuffer('image/png');
}

/**
 * sharpを使用したシンプルなテクスチャ生成（canvasが利用できない場合）
 */
async function generateSimpleTextureWithSharp(description, itemName, textureSize = 16) {
  const colors = extractColorsFromDescription(description);
  
  // シンプルなグラデーション画像を生成
  const svg = `
    <svg width="${textureSize}" height="${textureSize}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${colors.primary};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${colors.secondary};stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${textureSize}" height="${textureSize}" fill="url(#grad)" />
    </svg>
  `;

  const buffer = Buffer.from(svg);
  return await sharp(buffer)
    .resize(textureSize, textureSize)
    .png()
    .toBuffer();
}

/**
 * 説明から色を抽出（簡易版）
 */
function extractColorsFromDescription(description) {
  const desc = description.toLowerCase();
  
  // 色のマッピング
  const colorMap = {
    '赤': '#FF0000', 'red': '#FF0000',
    '青': '#0000FF', 'blue': '#0000FF',
    '緑': '#00FF00', 'green': '#00FF00',
    '黄': '#FFFF00', 'yellow': '#FFFF00',
    '紫': '#800080', 'purple': '#800080',
    'オレンジ': '#FFA500', 'orange': '#FFA500',
    '黒': '#000000', 'black': '#000000',
    '白': '#FFFFFF', 'white': '#FFFFFF',
    '金': '#FFD700', 'gold': '#FFD700',
    '銀': '#C0C0C0', 'silver': '#C0C0C0',
  };

  let primary = '#808080'; // デフォルトは灰色
  let secondary = '#606060';

  for (const [key, color] of Object.entries(colorMap)) {
    if (desc.includes(key)) {
      primary = color;
      secondary = adjustBrightness(color, -20);
      break;
    }
  }

  return { primary, secondary };
}

/**
 * 明度を調整
 */
function adjustBrightness(hex, percent) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.min(255, (num >> 16) + percent));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + percent));
  const b = Math.max(0, Math.min(255, (num & 0x0000FF) + percent));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

/**
 * 金属パターンを追加
 */
function addMetalPattern(ctx, size) {
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  for (let i = 0; i < size; i += 2) {
    ctx.fillRect(i, 0, 1, size);
  }
}

/**
 * 木目パターンを追加
 */
function addWoodPattern(ctx, size) {
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.lineWidth = 1;
  for (let i = 2; i < size; i += 3) {
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i + Math.sin(i) * 0.5);
    ctx.stroke();
  }
}

/**
 * 石パターンを追加
 */
function addStonePattern(ctx, size) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
  for (let i = 0; i < size; i += 2) {
    for (let j = 0; j < size; j += 2) {
      if (Math.random() > 0.5) {
        ctx.fillRect(i, j, 1, 1);
      }
    }
  }
}

/**
 * テクスチャを保存
 */
export async function saveTexture(textureBuffer, itemName, outputDir) {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const texturePath = path.join(outputDir, `${itemName}.png`);
  fs.writeFileSync(texturePath, textureBuffer);
  return texturePath;
}

/**
 * メイン処理
 */
export async function generateTexture(description, itemName, textureSize = 16, useAI = true) {
  console.log(`🎨 テクスチャを生成中: "${description}"`);
  console.log(`   アイテム名: ${itemName}`);
  console.log(`   サイズ: ${textureSize}×${textureSize}\n`);

  let textureBuffer;

  try {
    if (useAI && process.env.OPENAI_API_KEY) {
      console.log('🤖 OpenAI DALL-Eを使用して生成...');
      textureBuffer = await generateWithOpenAI(description, itemName, textureSize);
    } else {
      console.log('🎨 プロシージャル生成を使用...');
      textureBuffer = await generateProceduralTexture(description, itemName, textureSize);
    }
  } catch (error) {
    console.warn('⚠️ AI生成に失敗、プロシージャル生成にフォールバック:', error.message);
    textureBuffer = await generateProceduralTexture(description, itemName, textureSize);
  }

  // テクスチャを保存
  const texturesDir = path.join(projectRoot, 'resourcepack', 'assets', 'minecraft', 'textures', 'item');
  const texturePath = await saveTexture(textureBuffer, itemName, texturesDir);

  console.log(`✅ テクスチャを保存: ${texturePath}\n`);
  return texturePath;
}

// コマンドライン実行時
if (import.meta.url === `file://${process.argv[1]}`) {
  const description = process.argv[2];
  const itemName = process.argv[3] || 'generated_item';
  const textureSize = parseInt(process.argv[4]) || 16;
  const useAI = process.argv[5] !== '--no-ai';

  if (!description) {
    console.error('使用方法: node texture-generator.js "説明" [アイテム名] [サイズ] [--no-ai]');
    process.exit(1);
  }

  generateTexture(description, itemName, textureSize, useAI)
    .then(() => {
      console.log('✅ 完了！');
    })
    .catch(error => {
      console.error('❌ エラー:', error);
      process.exit(1);
    });
}
