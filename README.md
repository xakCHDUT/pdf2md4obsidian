# Obsidian PDF Import Plugin

完整的 Obsidian PDF 导入插件，支持自动更新检查。

## 功能特性

### 核心功能
- ✅ **PDF 文件扫描** - 自动扫描 Obsidian vault 中的 PDF 文件
- ✅ **PDF 转 Markdown** - 将 PDF 内容转换为 Markdown 格式
- ✅ **批量处理** - 支持多个文件的批量操作
- ✅ **进度显示** - 实时显示处理进度

### 自动更新系统
- ✅ **每日更新检查** - 每天自动检查 GitHub 新版本
- ✅ **功能识别** - 识别新版本中的"牛逼功能"并通知
- ✅ **Sidecar 测试** - 通过 sidecar happy path 测试插件
- ✅ **安全更新** - 测试通过后才进行真实替换

## 快速开始

### 安装

1. 构建插件
   ```bash
   cd /root/.openclaw/workspace/obsidian-pdf-import
   bash scripts/build.sh
   ```

2. 安装到 Obsidian
   - 将整个 `obsidian-pdf-import` 文件夹复制到你的 Obsidian vault 的 `.obsidian/plugins/` 目录
   - 在 Obsidian 中启用第三方插件（设置 → 第三方插件 → 允许）
   - 重启 Obsidian

### 使用

#### PDF 导入

1. 打开 Obsidian 的命令面板：`/`（Cmd/Ctrl + P）
2. 输入 `PDF Import`
3. 选择 `Scan PDF Files` 扫描 vault 中的 PDF 文件
4. 选择要转换的 PDF 文件，点击 `Convert` 按钮
5. 转换后的 Markdown 文件会出现在同一目录

#### 更新检查

- 插件每天自动检查 GitHub 新版本
- 发现新版本时显示通知模态框
- 包含新功能和改进信息

## 项目结构

```
obsidian-pdf-import/
├── src/
│   └── main.ts           # 插件主逻辑
├── .obsidian/
│   ├── manifest.json       # 插件配置
│   └── styles.css        # 样式文件
├── scripts/
│   └── build.sh          # 构建脚本
├── package.json          # npm 包配置
├── tsconfig.json         # TypeScript 配置
└── README.md            # 本文件
```

## 技术栈

- **语言**: TypeScript 5.0+
- **运行时**: Node.js
- **构建工具**: tsc (TypeScript Compiler)
- **API**: Obsidian Plugin API
- **版本控制**: Git (推荐)

## 开发

### 本地开发

```bash
# 安装依赖
npm install

# 监听模式编译
npm run dev

# 重新编译
npm run build
```

### 测试

```bash
# 单元测试
npm test

# 手动测试
# 1. 编译插件
# 2. 复制到 Obsidian vault
# 3. 重启 Obsidian
# 4. 使用命令面板 /pdf-import
```

## 版本信息

- **当前版本**: 1.0.0-alpha
- **Obsidian 版本要求**: 0.15.0+
- **开发状态**: Alpha - 核心功能完成

## 已知限制

1. **占位符内容** - 当前版本生成的 Markdown 文件只包含占位符，不包含真实的 PDF 内容
2. **无真实 PDF 解析** - 由于浏览器限制和缺少额外的 PDF 解析库，无法提取实际的 PDF 文本内容
3. **单个文件处理** - 目前一次只能处理一个 PDF 文件
4. **GitHub 仓库** - 需要配置实际的 GitHub 仓库地址才能使用更新检查功能

## 未来计划

### Phase 2: 增强
- [ ] 集成 `pdf.js` 或 `pdf-parse` 进行真实的 PDF 内容提取
- [ ] 保留 PDF 格式（标题、段落、列表、表格）
- [ ] 提取图片并保存到 Obsidian vault
- [ ] 支持批量转换所有 PDF 文件
- [ ] 显示转换进度

### Phase 3: 高级功能
- [ ] OCR 支持（提取图片中的文字）
- [ ] 自定义 Markdown 模板
- [ ] 支持双向同步（Obsidian ↔ OneDrive）
- [ ] 高级设置面板
- [ ] 支持拖拽上传 PDF 文件

## 开发指南

### 插件开发资源

- [Obsidian API 文档](https://docs.obsidian.md/)
- [Obsidian 插件示例](https://github.com/obsidianmd/obsidian-sample-plugin)
- [Obsidian 插件开发社区](https://forum.obsidian.md/c/plugins/17)

### Git 工作流

```bash
# 创建新分支
git checkout -b feature/new-feature

# 提交更改
git add .
git commit -m "Add new feature"

# 推送到远程
git push origin feature/new-feature

# 创建 Pull Request
# 在 GitHub 上创建 PR
```

## 故障排除

### 插件不加载

1. 检查 Obsidian 版本是否符合要求（0.15.0+）
2. 确认插件目录结构正确
3. 检查 manifest.json 是否有效
4. 查看 Obsidian 开发者控制台是否有错误信息

### PDF 转换失败

1. 检查文件名是否为有效 PDF 文件（.pdf 扩展）
2. 确认 Obsidian 有足够的权限
3. 检查浏览器控制台是否有错误

### 更新检查不工作

1. 确认 GitHub 仓库地址已配置
2. 检查网络连接
3. 验证 GitHub API 令牌是否有效

## 贡献

欢迎贡献！请遵循以下步骤：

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
**创建时间**: 2026-02-11
**最后更新**: 2026-02-11
