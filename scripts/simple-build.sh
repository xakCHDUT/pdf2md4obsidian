# Simple Build Script

echo "🔨 Simple Build Script for Obsidian Plugin"

# 直接复制 TypeScript 源文件作为 JavaScript（简化版本）
echo "📋 Creating simplified JavaScript version..."

# 创建 main.js
cat > main.js << 'EOF'
// Obsidian PDF Import Plugin - Simplified Version
// Note: This is a placeholder version. Real PDF parsing requires additional libraries.

console.log('PDF Import Plugin loaded');

class PDFImportPlugin {
    constructor() {
        this.app = null;
        this.vault = null;
        this.files = [];
    }

    async onload() {
        console.log('Plugin loaded');
        this.app = this;
        this.vault = this.app.vault;
        
        // 注册命令
        this.registerCommands();
        
        // 扫描 PDF 文件
        await this.scanPDFFiles();
    }

    registerCommands() {
        // 注册主要的 PDF 导入命令
        this.addCommand({
            id: 'pdf-import',
            name: 'PDF Import',
            callback: () => {
                this.showPDFImportModal();
            }
        });
        
        // 注册 PDF 扫描命令
        this.addCommand({
            id: 'pdf-scan',
            name: 'Scan PDF Files',
            callback: () => {
                this.scanPDFFiles();
            }
        });
    }

    async scanPDFFiles() {
        const files = await this.vault.getMarkdownFiles();
        const pdfFiles = files.filter(f => f.extension === 'pdf');
        
        if (pdfFiles.length === 0) {
            new Notice('No PDF files found');
            return;
        }
        
        new Notice(`Found ${pdfFiles.length} PDF files`);
        
        // 显示 PDF 列表模态框
        this.showPDFFilesModal(pdfFiles);
    }

    showPDFFilesModal(files) {
        const modal = new PDFFilesModal(this.app, files);
        modal.open();
    }

    showPDFImportModal() {
        const modal = new PDFImportModal(this.app);
        modal.open();
    }

    async convertPDF(file) {
        // 简化版本：创建占位符 Markdown
        const content = this.extractPlaceholderContent(file);
        const newFileName = file.basename.replace('.pdf', '.md');
        
        try {
            await this.vault.createMarkdownFile(newFileName, content);
            new Notice(`Created: ${newFileName}`);
            return true;
        } catch (error) {
            console.error('Conversion error:', error);
            new Notice(`Failed: ${error.message}`);
            return false;
        }
    }

    extractPlaceholderContent(file) {
        return \`# \${file.basename}

> PDF File Conversion

**Filename**: \${file.basename}
**Converted at**: \${new Date().toISOString()}

## Note

This is a placeholder version. The actual PDF content extraction requires additional libraries (pdf.js, pdf-parse, etc.).

\`\`\`

---

*Plugin: Obsidian PDF Import*
*Version: 1.0.0-alpha (Simplified)*
\`;
    }
}

class PDFFilesModal extends Modal {
    constructor(app, files) {
        super(app);
        this.files = files;
    }

    onOpen() {
        const { contentEl } = this;
        
        contentEl.empty();
        contentEl.createEl('h2', { text: 'PDF Files Found' });
        contentEl.createEl('p', { text: \`Found \${this.files.length} PDF files in vault\` });
        
        // 创建文件列表
        const fileList = contentEl.createEl('ul', { cls: 'file-list' });
        
        this.files.forEach(file => {
            const fileItem = fileList.createEl('li', { cls: 'file-item' }, (item) => {
                item.createEl('div', { cls: 'file-info' }, (div) => {
                    div.createEl('span', { text: file.basename });
                    div.createEl('br');
                    div.createEl('span', { text: \`\${(file.stat.size / 1024).toFixed(1)} KB\` });
                });
                
                item.createEl('button', { 
                    text: '🔄 Convert',
                    cls: 'convert-btn',
                    click: async () => {
                        const success = await (this.app.plugins.plugins['pdf-import'] as any).convertPDF(file);
                        if (success) {
                            item.querySelector('.convert-btn').textContent = '✓ Done';
                            item.querySelector('.convert-btn').classList.add('done');
                        } else {
                            new Notice('Conversion failed');
                        }
                    }
                });
            });
        });
        
        contentEl.appendChild(fileList);
        
        // 底部操作
        const footer = contentEl.createEl('div', { cls: 'modal-footer' });
        footer.createEl('button', { 
            text: 'Close',
            cls: 'mod-cta',
            click: () => {
                this.close();
            }
        });
        
        contentEl.appendChild(footer);
    }
}

class PDFImportModal extends Modal {
    constructor(app) {
        super(app);
        this.files = [];
    }

    onOpen() {
        const { contentEl } = this;
        
        contentEl.empty();
        contentEl.createEl('h2', { text: 'PDF Import' });
        contentEl.createEl('p', { text: 'Scan your vault for PDF files and convert them to Markdown.' });
        
        contentEl.createEl('div', { cls: 'plugin-actions' }, (div) => {
            div.createEl('button', { 
                text: '🔍 Scan PDF Files',
                cls: 'mod-cta',
                click: () => {
                    (this.app.plugins.plugins['pdf-import'] as any).scanPDFFiles();
                    this.close();
                }
            });
        });
        
        contentEl.createEl('div', { cls: 'modal-footer' });
        const footer = contentEl.lastChild;
        footer.createEl('button', { 
            text: 'Close',
            cls: 'mod-cta',
            click: () => {
                this.close();
            }
        });
        
        contentEl.appendChild(footer);
    }
}

module.exports = PDFImportPlugin;
EOF

echo "✅ Created main.js (simplified version)"
echo "📊 File info:"
echo "  - Size: $(du -h main.js | cut -f1)"
echo "  - Files: main.js"
echo ""
echo "📦 Plugin structure ready!"
echo "   - main.js (simplified plugin)"
echo "   - manifest.json"
echo "   - styles.css"
echo ""
echo "📝 To install:"
echo "  1. Copy the entire 'obsidian-pdf-import' folder to your Obsidian vault"
echo "  2. Enable third-party plugins in Obsidian settings"
echo "  3. Reload Obsidian or re-install the plugin"
echo ""
echo "⚠️  Note: This is a simplified version without TypeScript compilation"
