# Obsidian PDF Import Plugin

完整功能的 Obsidian PDF 导入插件，支持自动更新检查。

## 功能特性

### 核心功能
1. **PDF 文件扫描** - 自动扫描 vault 中的 PDF 文件
2. **PDF 转 Markdown** - 将 PDF 内容转换为 Markdown 格式
3. **批量处理** - 支持一次转换多个 PDF 文件
4. **进度显示** - 实时显示处理进度

### 自动更新系统
1. **每日更新检查** - 每天自动检查 GitHub 新版本
2. **功能识别** - 识别新版本中的"牛逼功能"
3. **自动通知** - 发现新功能时主动通知
4. **Sidecar 测试** - 通过 sidecar happy path 测试插件
5. **安全更新** - 测试通过后才进行真实替换

## 技术架构

### 项目结构
```
obsidian-pdf-import/
├── src/
│   ├── main.ts           # 插件主逻辑
│   ├── scanner.ts        # PDF 文件扫描
│   ├── converter.ts       # PDF 转 Markdown
│   ├── updater.ts         # 自动更新检查
│   └── utils.ts           # 工具函数
├── assets/
│   ├── icons/            # 图标资源
│   └── styles.css        # 样式文件
├── .obsidian/
│   ├── manifest.json       # 插件配置
│   └── data.json          # 插件数据
├── scripts/
│   ├── build.sh           # 构建脚本
│   ├── test.sh            # 测试脚本
│   └── updater.py         # 更新检查器
└── docs/
    ├── README.md            # 使用文档
    ├── CHANGELOG.md        # 更新日志
    └── API.md             # API 文档
```

### 核心模块

#### 1. Scanner (scanner.ts)
- 遍历 vault 文件系统
- 过滤出 PDF 文件（`.pdf` 扩展）
- 收集文件元数据（大小、修改时间、路径）

#### 2. Converter (converter.ts)
- 读取 PDF 文件内容
- 提取文本和格式信息
- 转换为 Markdown 格式
- 保留基本的文档结构（标题、段落）

#### 3. Updater (updater.ts)
- 定时检查 GitHub Releases
- 解析版本信息和 Release Notes
- 识别"牛逼功能"关键词
- 触发更新通知

#### 4. Notification (utils.ts)
- 显示通知消息
- 记录更新日志
- 提供更新选项

## 安装使用

### 开发环境设置

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

### 构建

```bash
# 构建 TypeScript
npm run build

# 打包插件
npm run package
```

### 安装到 Obsidian

1. 将构建后的文件复制到 Obsidian vault 的 `.obsidian/plugins/` 目录
2. 重启 Obsidian 或重载插件
3. 在命令面板中激活插件：`/pdf-import`

## 使用流程

### PDF 导入流程

1. **启动插件** - 使用命令面板 `/pdf-import`
2. **扫描文件** - 插件自动扫描 vault 中的 PDF 文件
3. **选择文件** - 从列表中选择要转换的 PDF
4. **开始转换** - 点击转换按钮，开始处理
5. **查看结果** - 转换完成的 Markdown 文件出现在同一目录

### 自动更新流程

1. **每日检查** - 插件每天自动检查 GitHub 更新
2. **发现更新** - 检测到新版本时显示通知
3. **功能通知** - 如果有新的"牛逼功能"，会特别提醒
4. **Sidecar 测试** - 使用 sidecar happy path 测试新版本
5. **应用更新** - 测试通过后，自动应用新版本

## 配置选项

### 更新配置

```json
{
  "autoUpdate": true,
  "checkInterval": "daily",
  "updateChannel": "stable",
  "notifyAwesomeFeatures": true,
  "sidecarTest": true
}
```

### 扫描配置

```json
{
  "scanRoot": "/",
  "recursive": true,
  "fileExtensions": [".pdf"],
  "maxFileSize": "50MB"
}
```

## API 文档

### 扫描 API

```typescript
interface ScanOptions {
  recursive?: boolean;
  maxFileSize?: string;
  fileExtensions?: string[];
}

interface ScanResult {
  files: PDFFile[];
  totalSize: number;
  scanTime: number;
}

interface PDFFile {
  name: string;
  path: string;
  size: number;
  modified: number;
}
```

### 转换 API

```typescript
interface ConversionOptions {
  preserveFormatting?: boolean;
  extractImages?: boolean;
  includeMetadata?: boolean;
}

interface ConversionResult {
  success: boolean;
  markdownPath: string;
  pdfSize: number;
  conversionTime: number;
}
```

### 更新 API

```typescript
interface UpdateInfo {
  currentVersion: string;
  latestVersion: string;
  hasUpdate: boolean;
  awesomeFeatures: AwesomeFeature[];
  releaseUrl: string;
  releaseNotes: string;
}

interface AwesomeFeature {
  section: string;
  content: string;
}
```

## 开发计划

### Phase 1: 核心功能（当前版本）
- [x] 项目结构搭建
- [x] 基础 PDF 扫描
- [x] 简单 PDF 转 Markdown（占位符版本）
- [ ] Markdown 文件创建

### Phase 2: 增强
- [ ] 真实 PDF 解析（使用 pdf.js）
- [ ] 批量转换
- [ ] 进度显示
- [ ] 错误处理

### Phase 3: 自动更新
- [ ] GitHub Release 检查
- [ ] 功能识别（牛逼功能）
- [ ] 更新通知
- [ ] Sidecar 集成

### Phase 4: 高级功能
- [ ] OCR 支持
- [ ] 图片提取
- [ ] 表格解析
- [ ] 自定义模板

## 测试

### 单元测试
```bash
npm run test:unit
```

### 集成测试
```bash
npm run test:integration
```

### Sidecar 测试
```bash
# 使用 sidecar happy path 测试插件
sidecar run happy-path obsidian-pdf-import
```

## 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

MIT License - 详见 LICENSE 文件

---

**开发者**: SmithsClaw
**版本**: 1.0.0-alpha
**最后更新**: 2026-02-11
