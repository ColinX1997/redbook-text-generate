// utils/util.js
/**
 * 通用工具函数
 */

/**
 * 格式化时间
 * @param {Date} date 日期对象
 * @param {string} format 格式字符串
 * @returns {string} 格式化后的时间字符串
 */
function formatTime(date, format = 'YYYY-MM-DD HH:mm:ss') {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return format
    .replace('YYYY', year)
    .replace('MM', month.toString().padStart(2, '0'))
    .replace('DD', day.toString().padStart(2, '0'))
    .replace('HH', hour.toString().padStart(2, '0'))
    .replace('mm', minute.toString().padStart(2, '0'))
    .replace('ss', second.toString().padStart(2, '0'))
}

/**
 * 防抖函数
 * @param {Function} func 要防抖的函数
 * @param {number} wait 等待时间
 * @returns {Function} 防抖后的函数
 */
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * 节流函数
 * @param {Function} func 要节流的函数
 * @param {number} limit 间隔时间
 * @returns {Function} 节流后的函数
 */
function throttle(func, limit) {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

/**
 * 验证API密钥格式
 * @param {string} apiKey API密钥
 * @returns {boolean} 是否有效
 */
function validateApiKey(apiKey) {
  if (!apiKey || typeof apiKey !== 'string') {
    return false
  }
  
  // DeepSeek API密钥通常以sk-开头
  return apiKey.trim().startsWith('sk-') && apiKey.trim().length > 10
}

/**
 * 验证内容长度
 * @param {string} content 内容
 * @param {number} minLength 最小长度
 * @param {number} maxLength 最大长度
 * @returns {Object} 验证结果
 */
function validateContentLength(content, minLength = 10, maxLength = 500) {
  if (!content || typeof content !== 'string') {
    return { valid: false, message: '内容不能为空' }
  }
  
  const length = content.trim().length
  
  if (length < minLength) {
    return { valid: false, message: `内容至少需要${minLength}个字符` }
  }
  
  if (length > maxLength) {
    return { valid: false, message: `内容不能超过${maxLength}个字符` }
  }
  
  return { valid: true, message: '内容格式正确' }
}

/**
 * 复制文本到剪贴板
 * @param {string} text 要复制的文本
 * @param {string} successMessage 成功提示消息
 */
function copyToClipboard(text, successMessage = '已复制到剪贴板') {
  if (!text) {
    wx.showToast({
      title: '复制内容为空',
      icon: 'none'
    })
    return
  }

  wx.setClipboardData({
    data: text,
    success: () => {
      wx.showToast({
        title: successMessage,
        icon: 'success'
      })
    },
    fail: () => {
      wx.showToast({
        title: '复制失败',
        icon: 'error'
      })
    }
  })
}

/**
 * 生成随机颜色
 * @returns {string} 十六进制颜色值
 */
function generateRandomColor() {
  const colors = [
    '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', 
    '#2196F3', '#00BCD4', '#009688', '#4CAF50',
    '#8BC34A', '#CDDC39', '#FFC107', '#FF9800',
    '#FF5722', '#795548', '#607D8B'
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

/**
 * 获取平台配置
 * @param {string} platform 平台标识
 * @returns {Object} 平台配置
 */
function getPlatformConfig(platform) {
  const configs = {
    xiaohongshu: {
      name: '小红书',
      icon: '📱',
      color: '#FF2442',
      maxTitle: 20,
      maxDescription: 200
    },
    douyin: {
      name: '抖音',
      icon: '🎵',
      color: '#000000',
      maxTitle: 15,
      maxDescription: 100
    },
    weibo: {
      name: '微博',
      icon: '💬',
      color: '#E6162D',
      maxTitle: 25,
      maxDescription: 140
    }
  }
  
  return configs[platform] || configs.xiaohongshu
}

/**
 * 检查网络状态
 * @returns {Promise} 网络状态
 */
function checkNetworkStatus() {
  return new Promise((resolve) => {
    wx.getNetworkType({
      success: (res) => {
        const networkType = res.networkType
        resolve({
          isConnected: networkType !== 'none',
          networkType: networkType
        })
      },
      fail: () => {
        resolve({
          isConnected: false,
          networkType: 'unknown'
        })
      }
    })
  })
}

/**
 * 显示加载提示
 * @param {string} title 提示文字
 */
function showLoading(title = '加载中...') {
  wx.showLoading({
    title: title,
    mask: true
  })
}

/**
 * 隐藏加载提示
 */
function hideLoading() {
  wx.hideLoading()
}

module.exports = {
  formatTime,
  debounce,
  throttle,
  validateApiKey,
  validateContentLength,
  copyToClipboard,
  generateRandomColor,
  getPlatformConfig,
  checkNetworkStatus,
  showLoading,
  hideLoading
}
