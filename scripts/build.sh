#!/bin/bash
# Obsidian PDF Import Plugin - Build Script

echo "🔨 Building Obsidian PDF Import Plugin..."

# 清理构建目录
echo "🧹 Cleaning build directory..."
rm -rf main.js

# 编译 TypeScript
echo "📦 Compiling TypeScript..."
npx tsc

if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "📦 Main file: main.js"
    echo "📄 Output size: $(du -h main.js | cut -f1)"
else
    echo "❌ Build failed!"
    exit 1
fi
