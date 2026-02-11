const fs = require('fs-extra');
const path = require('path');
const { execSync } = require('child_process');

console.log('📦 Building Obsidian PDF Import Plugin...');

// 清理旧的构建文件
console.log('🧹 Cleaning old build files...');
const mainJsPath = path.join(__dirname, '..', 'main.js');
if (fs.existsSync(mainJsPath)) {
    fs.unlinkSync(mainJsPath);
    console.log('  Removed old main.js');
}

// 创建 .obsidian 目录结构
console.log('📁 Creating .obsidian directory structure...');
const obsidianDir = path.join(__dirname, '..', '.obsidian');
fs.ensureDirSync(obsidianDir);

// 复制文件
console.log('📋 Copying files...');
const filesToCopy = [
    { src: 'main.js', dest: 'main.js' },
    { src: 'manifest.json', dest: 'manifest.json' },
    { src: 'styles.css', dest: 'styles.css' }
];

filesToCopy.forEach(file => {
    const srcPath = path.join(__dirname, '..', 'src', file.src);
    const destPath = path.join(obsidianDir, file.dest);
    fs.copySync(srcPath, destPath);
    console.log(`  Copied ${file.src} → ${file.dest}`);
});

console.log('\n✅ Build completed!');
console.log('📦 Package: .obsidian/');
console.log('📄 Files:');
console.log('  - main.js');
console.log('  - manifest.json');
console.log('  - styles.css');
console.log('\n📦 To install: Copy the .obsidian folder to your Obsidian vault');
console.log('🔗 Documentation: See README.md for usage instructions');
