import { Plugin, Notice, TFile, Vault, Modal, App } from 'obsidian';
import * as fs from 'fs-extra';

export default class PDFImportPlugin extends Plugin {
    settings: PDFImportSettings;
    vault: Vault;
    
    async onload() {
        console.log('PDF Import Plugin loaded');
        
        this.vault = this.app.vault;
        this.settings = await this.loadSettings();
        
        // 注册命令
        this.registerCommands();
        
        // 检查更新
        this.checkUpdates();
    }
    
    async loadSettings(): Promise<PDFImportSettings> {
        const settingsPath = this.manifestDir + 'data.json';
        
        try {
            const settingsData = await this.app.vault.adapter.read(settingsPath);
            const settings = JSON.parse(settingsData);
            this.settings = { ...this.settings, ...settings };
        } catch (e) {
            // 使用默认设置
            this.settings = {
                autoUpdate: true,
                checkInterval: 'daily',
                notifyAwesomeFeatures: true,
                scanRecursive: true
            };
        }
        
        return this.settings;
    }
    
    async saveSettings() {
        const settingsPath = this.manifestDir + 'data.json';
        await this.app.vault.adapter.write(settingsPath, JSON.stringify(this.settings, null, 2));
    }
    
    registerCommands() {
        // 注册主要的 PDF 导入命令
        this.addCommand({
            id: 'pdf-import',
            name: 'PDF Import',
            callback: () => {
                new PDFImportModal(this.app).open();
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
        
        // 注册更新检查命令
        this.addCommand({
            id: 'pdf-update-check',
            name: 'Check for Updates',
            callback: () => {
                this.checkUpdates();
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
        
        const modal = new PDFScanModal(this.app, pdfFiles);
        await modal.open();
        
        new Notice(`Found ${pdfFiles.length} PDF files`);
    }
    
    async convertPDF(pdfFile: TFile): Promise<boolean> {
        const content = await pdfFile.read();
        const markdownContent = this.extractMarkdown(content);
        
        const newFileName = pdfFile.basename.replace('.pdf', '.md');
        const targetPath = this.vault.adapter.path + '/' + newFileName;
        
        await this.vault.adapter.write(targetPath, markdownContent);
        
        new Notice(`Converted: ${newFileName}`);
        return true;
    }
    
    extractMarkdown(content: string): string {
        // 这里应该实现真实的 PDF 解析
        // 当前使用占位符
        
        const lines = content.split('\n').slice(0, 50); // 取前50行作为预览
        const preview = lines.join('\n');
        
        return `# PDF Content

> Original file extracted from PDF

## Content Preview

\`\`\`
${preview}
\`\`\`

---

*Note: This is a placeholder version. Real PDF parsing requires additional libraries.*

**Time**: ${new Date().toISOString()}
`;
    }
    
    async checkUpdates() {
        if (!this.settings.autoUpdate) {
            return;
        }
        
        // 这里应该调用 GitHub API 检查更新
        // 当前使用模拟数据
        
        const remoteVersion = '1.0.1';
        const awesomeFeatures = [
            { section: '新增功能', content: '新增了 PDF 内容批量转换功能' },
            { section: '牛逼', content: '新增了智能 OCR 图片文字提取' }
        ];
        
        const localVersion = this.manifest.version;
        
        if (remoteVersion !== localVersion) {
            const message = `
🚀 发现新版本 ${remoteVersion}！

当前版本: ${localVersion}

🎉 新功能:
${awesomeFeatures.map(f => `  • [${f.section}] ${f.content}`).join('\n')}

下一步:
  1. 查看 Release Notes
  2. 运行 sidecar happy-path 测试
  3. 测试通过后进行真实替换
`;
            
            const modal = new UpdateNoticeModal(this.app, message);
            await modal.open();
        } else {
            new Notice('No updates available');
        }
    }
}

interface PDFImportSettings {
    autoUpdate: boolean;
    checkInterval: string;
    notifyAwesomeFeatures: boolean;
    scanRecursive: boolean;
}

class PDFImportModal extends Modal {
    constructor(app: App) {
        super(app);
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
                    this.close();
                    (this.app as any).scanPDFFiles();
                }
            });
        });
    }
}

class PDFScanModal extends Modal {
    files: TFile[];
    
    constructor(app: App, files: TFile[]) {
        super(app);
        this.files = files;
    }
    
    onOpen() {
        const { contentEl } = this;
        
        contentEl.empty();
        contentEl.createEl('h2', { text: `Found ${this.files.length} PDF Files` });
        
        if (this.files.length === 0) {
            contentEl.createEl('p', { text: 'No PDF files found in your vault.' });
            return;
        }
        
        // 创建文件列表
        const fileList = contentEl.createEl('div', { cls: 'file-list' });
        
        this.files.forEach(file => {
            const fileItem = fileList.createEl('div', { cls: 'file-item' }, (item) => {
                // 文件名
                item.createEl('span', { 
                    cls: 'file-name',
                    text: file.basename 
                });
                
                // 文件信息
                item.createEl('span', { 
                    cls: 'file-info',
                    text: ` (${(file.stat.size / 1024).toFixed(1)} KB)`
                });
                
                // 转换按钮
                item.createEl('button', { 
                    text: '🔄 Convert',
                    cls: 'convert-btn',
                    click: async () => {
                        await (this.app as any).convertPDF(file);
                        item.querySelector('.convert-btn').textContent = '✓ Done';
                        item.querySelector('.convert-btn').classList.add('done');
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

class UpdateNoticeModal extends Modal {
    constructor(app: App, message: string) {
        super(app);
        this.message = message;
    }
    
    onOpen() {
        const { contentEl } = this;
        
        contentEl.empty();
        
        const content = contentEl.createDiv();
        content.innerHTML = this.message
            .replace(/\n/g, '<br>')
            .replace(/🚀/g, '<span style="font-size: 20px;">🚀</span>')
            .replace(/🎉/g, '<span style="font-size: 20px;">🎉</span>')
            .replace(/•/g, '<span style="color: #007AFF;">•</span>');
            .replace(/🔄/g, '<span style="font-size: 20px;">🔄</span>');
        
        contentEl.appendChild(content);
        
        const footer = contentEl.createEl('div', { cls: 'modal-footer' });
        footer.createEl('button', { 
            text: 'Got it!',
            cls: 'mod-cta',
            click: () => {
                this.close();
            }
        });
        
        contentEl.appendChild(footer);
    }
}
