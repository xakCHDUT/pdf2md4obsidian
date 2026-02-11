import { App, TFile } from 'obsidian';

export default class PDFImportPlugin extends Plugin {
  onload() {
    console.log('PDF Import Plugin loaded');
    
    this.registerCommand('/pdf-import', 'PDF Import", async (checking: boolean) => {
      new PDFImportModal(this.app).open();
    });

    this.registerCommand('/pdf-scan', "Scan PDF Files", async () => {
      const files = await this.app.vault.getMarkdownFiles();
      const pdfFiles = files.filter(f => f.extension === 'pdf');
      
      const modal = new PDFScanModal(this.app, pdfFiles);
      modal.open();
    });
  }
}

class PDFImportModal extends Modal {
  files: TFile[];
  
  constructor(app: App, files: TFile[]) {
    super(app);
    this.files = files;
  }

  onOpen() {
    const { contentEl } = this;
    
    contentEl.empty();
    contentEl.createEl('h2', { text: 'PDF Files Found' });
    contentEl.createEl('p', { text: `Found ${this.files.length} PDF files in vault` });
    
    contentEl.createEl('ul', {}, (ul) => {
      this.files.forEach(file => {
        ul.createEl('li', {}, (li) => {
          li.createEl('div', { cls: 'file-item' }, (div) => {
            div.createEl('span', { text: file.basename });
            div.createEl('button', { 
              text: 'Convert', 
              cls: 'mod-cta',
              click: async () => {
                await this.convertPDF(file);
              }
            });
          });
        });
      });
    });
    
    contentEl.createEl('div', { cls: 'modal-actions' }, (div) => {
      div.createEl('button', { 
        text: 'Close',
        cls: 'mod-cta',
        click: () => {
          this.close();
        }
      });
    });
  }

  async convertPDF(file: TFile) {
    // 这里实现简单的转换提示
    // 实际的 PDF 解析需要额外的库（pdfjs、pdfplumber 等）
    const newFileName = file.basename.replace('.pdf', '.md');
    const targetFile = await this.app.vault.createMarkdownFile(newFileName);
    
    await targetFile.write(`# ${file.basename}\n\n> Converted from PDF\n\nThis is a placeholder for actual PDF content.\n\nConversion time: ${new Date().toISOString()}`);
    
    new Notice('Conversion complete', `${newFileName} created`);
    this.close();
  }
}

class PDFScanModal extends Modal {
  files: TFile[];
  
  constructor(app: App) {
    super(app);
    this.files = [];
  }

  onOpen() {
    this.loadSettings();
  }

  async loadSettings() {
    const files = await this.app.vault.getMarkdownFiles();
    this.files = files.filter(f => f.extension === 'pdf');
    this.displayFiles();
  }

  displayFiles() {
    const { contentEl } = this;
    
    contentEl.empty();
    contentEl.createEl('h2', { text: 'PDF Files in Vault' });
    
    if (this.files.length === 0) {
      contentEl.createEl('p', { text: 'No PDF files found.' });
    } else {
      contentEl.createEl('ul', {}, (ul) => {
        this.files.forEach(file => {
          ul.createEl('li', {}, (li) => {
            li.createEl('div', { cls: 'file-item' }, (div) => {
              div.createEl('span', { text: file.basename });
              div.createEl('button', { 
                text: 'Import',
                cls: 'mod-cta',
                click: async () => {
                  await this.importPDF(file);
                }
              });
            });
          });
        });
      });
    }
    
    contentEl.createEl('div', { cls: 'modal-actions' }, (div) => {
      div.createEl('button', { 
        text: 'Cancel',
        cls: 'mod-cta',
        click: () => {
          this.close();
        }
      });
    });
  }

  async importPDF(file: TFile) {
    // 这里实现导入逻辑
    const content = await file.read();
    const markdownContent = this.extractContent(content);
    
    const newFileName = file.basename.replace('.pdf', '.md');
    const targetFile = await this.app.vault.createMarkdownFile(newFileName);
    await targetFile.write(markdownContent);
    
    new Notice('Import complete', `${newFileName} imported`);
    this.close();
  }

  extractContent(content: string): string {
    // 占位符实现
    return `# ${new Date().toISOString()}\n\n> PDF content extraction (placeholder)\n\n${content}`;
  }
}

class Notice extends Notice {
  constructor(app: App, message: string) {
    super(app);
    this.setMessage(message);
    setTimeout(() => this.hide(), 3000);
  }
}

export default PDFImportPlugin;
