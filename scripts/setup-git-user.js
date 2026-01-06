/**
 * Gitユーザー情報を設定するスクリプト
 */

import { execSync } from 'child_process';
import readline from 'readline';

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
  console.log('🔧 Gitユーザー情報を設定します\n');

  const name = await question('GitHubのユーザー名（または表示名）を入力してください: ');
  if (!name) {
    console.log('ユーザー名が必要です。');
    rl.close();
    return;
  }

  const email = await question('GitHubのメールアドレスを入力してください: ');
  if (!email) {
    console.log('メールアドレスが必要です。');
    rl.close();
    return;
  }

  try {
    execSync(`git config --global user.name "${name}"`, { stdio: 'inherit' });
    execSync(`git config --global user.email "${email}"`, { stdio: 'inherit' });
    
    console.log('\n✅ Gitユーザー情報を設定しました！');
    console.log(`   名前: ${name}`);
    console.log(`   メール: ${email}\n`);
    
    // 設定を確認
    const configName = execSync('git config --global user.name', { encoding: 'utf-8' }).trim();
    const configEmail = execSync('git config --global user.email', { encoding: 'utf-8' }).trim();
    
    console.log('現在の設定:');
    console.log(`   名前: ${configName}`);
    console.log(`   メール: ${configEmail}\n`);
    
  } catch (error) {
    console.error('❌ 設定に失敗しました:', error.message);
  }

  rl.close();
}

main();
