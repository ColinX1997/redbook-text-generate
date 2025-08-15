# 微信小程序测试指南

## 项目结构说明

这个微信小程序是基于原 Angular 项目转换而来的 AI 内容生成工具，主要功能包括：

### 核心功能
- 🎯 支持小红书、抖音、微博三个平台的内容生成
- 🤖 集成 DeepSeek API 进行 AI 内容创作
- 📝 生成吸引人的标题、描述和热门标签
- 💾 本地存储 API 密钥，免重复输入
- 📋 一键复制生成内容

### 项目结构
```
wechat-miniprogram/
├── app.js                    # 小程序主入口
├── app.json                  # 小程序配置文件
├── app.wxss                  # 全局样式
├── project.config.json       # 项目配置
├── sitemap.json             # 站点地图配置
├── pages/                   # 页面目录
│   ├── index/              # 首页（内容输入页面）
│   │   ├── index.js
│   │   ├── index.json
│   │   ├── index.wxml
│   │   └── index.wxss
│   └── result/             # 结果页面（内容展示页面）
│       ├── result.js
│       ├── result.json
│       ├── result.wxml
│       └── result.wxss
└── utils/                  # 工具函数目录
    ├── api.js             # API 调用工具
    ├── storage.js         # 本地存储工具
    └── util.js            # 通用工具函数
```

## 如何测试小程序

### 1. 环境准备

#### 安装微信开发者工具
1. 下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 使用微信扫码登录开发者工具

#### 获取测试 AppID
1. 访问 [微信公众平台](https://mp.weixin.qq.com/)
2. 注册并创建小程序（个人或企业账号）
3. 获取 AppID（用于正式发布）
4. 或者使用测试号 AppID 进行开发测试

### 2. 导入项目

1. 打开微信开发者工具
2. 选择"小程序"项目类型
3. 点击"导入项目"
4. 选择项目目录：`c:\Workspace\dev\auto-text-generate\wechat-miniprogram`
5. 输入 AppID（可以先使用测试号）
6. 点击"导入"

### 3. 配置项目

#### 修改 AppID
编辑 `project.config.json` 文件：
```json
{
  "appid": "your-actual-app-id-here"
}
```

#### 配置服务器域名（重要）
由于小程序需要调用 DeepSeek API，需要在微信公众平台配置服务器域名：

1. 登录微信公众平台
2. 进入"开发" → "开发管理" → "开发设置"
3. 在"服务器域名"中添加：
   - request合法域名：`https://api.deepseek.com`

### 4. 获取 DeepSeek API 密钥

1. 访问 [DeepSeek 官网](https://www.deepseek.com/)
2. 注册账号并获取 API Key
3. API Key 格式通常为：`sk-xxxxxxxxxxxxxxxx`

### 5. 开始测试

#### 基础功能测试

1. **启动项目**
   - 在微信开发者工具中点击"编译"
   - 查看控制台是否有错误信息

2. **首页功能测试**
   - 选择不同平台（小红书、抖音、微博）
   - 输入 DeepSeek API 密钥
   - 输入内容描述（至少10个字符）
   - 点击"生成精彩内容"按钮

3. **结果页面测试**
   - 查看生成的标题、描述、标签
   - 测试复制功能
   - 测试重新生成功能

#### 高级功能测试

1. **本地存储测试**
   - 输入 API 密钥后重启小程序
   - 检查密钥是否自动填充
   - 测试清除密钥功能

2. **网络请求测试**
   - 在网络较慢环境下测试
   - 测试无网络环境的错误处理
   - 测试 API 密钥错误的情况

3. **用户体验测试**
   - 测试长文本输入
   - 测试特殊字符输入
   - 测试频繁点击生成按钮

### 6. 调试技巧

#### 使用控制台调试
```javascript
// 在代码中添加调试信息
console.log('API 请求参数:', requestData)
console.error('API 请求失败:', error)
```

#### 网络请求调试
1. 在开发者工具中打开"Network"面板
2. 查看 API 请求的详细信息
3. 检查请求头、响应状态等

#### 存储调试
```javascript
// 检查本地存储
console.log('当前存储的API密钥:', wx.getStorageSync('deepseek_api_key'))
```

### 7. 常见问题解决

#### API 请求失败
1. 检查 API 密钥是否正确
2. 确认服务器域名是否已配置
3. 检查网络连接状态

#### 页面跳转问题
```javascript
// 确保数据正确传递
wx.navigateTo({
  url: `/pages/result/result?data=${encodeURIComponent(JSON.stringify(resultData))}`
})
```

#### 样式显示问题
1. 检查 rpx 单位是否正确使用
2. 确认 CSS 选择器是否正确
3. 验证 flex 布局设置

### 8. 性能测试

#### 内存使用
1. 在开发者工具中查看内存使用情况
2. 长时间使用后检查是否有内存泄漏

#### 加载速度
1. 测试首次启动时间
2. 测试页面跳转速度
3. 测试 API 响应时间

### 9. 兼容性测试

#### 不同设备测试
1. 在开发者工具中切换不同设备型号
2. 测试 iPhone、Android 等不同系统
3. 测试不同屏幕尺寸的适配

#### 微信版本兼容
1. 设置最低微信版本要求
2. 测试新旧版本微信的兼容性

### 10. 发布前检查

#### 代码审查
- [ ] 移除所有 console.log 调试信息
- [ ] 检查 API 密钥等敏感信息是否妥善处理
- [ ] 确认所有功能正常工作

#### 配置检查
- [ ] 确认 AppID 配置正确
- [ ] 检查服务器域名配置
- [ ] 验证小程序基本信息

#### 提交审核
1. 在微信开发者工具中上传代码
2. 登录微信公众平台提交审核
3. 等待审核结果并及时处理反馈

## 注意事项

1. **API 安全**：不要在代码中硬编码 API 密钥
2. **网络安全**：确保所有网络请求都使用 HTTPS
3. **用户体验**：添加适当的加载状态和错误提示
4. **性能优化**：避免频繁的网络请求和存储操作

通过以上步骤，你可以全面测试这个微信小程序的功能和性能，确保在正式发布前所有功能都能正常工作。
