// pages/index/index.js
const app = getApp()
const { callDeepSeekAPI } = require('../../utils/api')
const { saveApiKey, getApiKey, clearApiKey } = require('../../utils/storage')
const { validateApiKey, validateContentLength, showLoading, hideLoading } = require('../../utils/util')

Page({
  data: {
    platforms: [
      { value: 'xiaohongshu', label: '小红书', icon: '📱', color: '#FF2442' },
      { value: 'douyin', label: '抖音', icon: '🎵', color: '#000000' },
      { value: 'weibo', label: '微博', icon: '💬', color: '#E6162D' }
    ],
    platformIndex: 0,
    apiKey: '',
    userContent: '',
    showApiKey: false,
    isLoading: false,
    error: '',
    hasResults: false
  },

  onLoad() {
    this.loadStoredData()
  },

  // 加载本地存储的数据
  loadStoredData() {
    const apiKey = getApiKey()
    if (apiKey) {
      this.setData({ apiKey })
    }
  },

  // 平台选择
  onPlatformChange(e) {
    this.setData({
      platformIndex: parseInt(e.detail.value)
    })
  },

  // API密钥输入
  onApiKeyInput(e) {
    const apiKey = e.detail.value
    this.setData({ apiKey })
    
    // 自动保存API密钥
    if (apiKey.trim()) {
      saveApiKey(apiKey)
    }
  },

  // 切换API密钥显示/隐藏
  toggleApiKeyVisibility() {
    this.setData({
      showApiKey: !this.data.showApiKey
    })
  },

  // 清除API密钥
  clearApiKey() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除已保存的API密钥吗？',
      success: (res) => {
        if (res.confirm) {
          if (clearApiKey()) {
            this.setData({ apiKey: '' })
            wx.showToast({
              title: 'API密钥已清除',
              icon: 'success'
            })
          }
        }
      }
    })
  },

  // 内容输入
  onContentInput(e) {
    this.setData({
      userContent: e.detail.value
    })
  },

  // 检查是否可以生成
  get canGenerate() {
    const apiKeyValid = validateApiKey(this.data.apiKey)
    const contentValid = validateContentLength(this.data.userContent).valid
    return apiKeyValid && contentValid
  },

  // 生成内容
  generateContent() {
    if (!this.canGenerate) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      })
      return
    }

    this.setData({
      isLoading: true,
      error: '',
      hasResults: false
    })

    const { platforms, platformIndex, apiKey, userContent } = this.data
    const platform = platforms[platformIndex].value

    callDeepSeekAPI(userContent, apiKey, platform)
      .then(result => {
        // 跳转到结果页面
        wx.navigateTo({
          url: `/pages/result/result?data=${encodeURIComponent(JSON.stringify(result))}`
        })
        this.setData({
          hasResults: true,
          isLoading: false
        })
      })
      .catch(error => {
        this.setData({
          error: error.message || '生成内容失败',
          isLoading: false
        })
        wx.showToast({
          title: '生成失败',
          icon: 'error'
        })
      })
  },

  // 清除结果
  clearResults() {
    this.setData({
      hasResults: false,
      error: ''
    })
  }
})
