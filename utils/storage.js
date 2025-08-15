// utils/storage.js
/**
 * 本地存储工具类
 */

const STORAGE_KEYS = {
  API_KEY: 'deepseek_api_key',
  USER_SETTINGS: 'user_settings',
  GENERATION_HISTORY: 'generation_history'
}

/**
 * 保存API密钥
 * @param {string} apiKey API密钥
 */
function saveApiKey(apiKey) {
  try {
    wx.setStorageSync(STORAGE_KEYS.API_KEY, apiKey)
    return true
  } catch (error) {
    console.error('保存API密钥失败:', error)
    return false
  }
}

/**
 * 获取API密钥
 * @returns {string} API密钥
 */
function getApiKey() {
  try {
    return wx.getStorageSync(STORAGE_KEYS.API_KEY) || ''
  } catch (error) {
    console.error('获取API密钥失败:', error)
    return ''
  }
}

/**
 * 清除API密钥
 */
function clearApiKey() {
  try {
    wx.removeStorageSync(STORAGE_KEYS.API_KEY)
    return true
  } catch (error) {
    console.error('清除API密钥失败:', error)
    return false
  }
}

/**
 * 保存用户设置
 * @param {Object} settings 用户设置
 */
function saveUserSettings(settings) {
  try {
    wx.setStorageSync(STORAGE_KEYS.USER_SETTINGS, settings)
    return true
  } catch (error) {
    console.error('保存用户设置失败:', error)
    return false
  }
}

/**
 * 获取用户设置
 * @returns {Object} 用户设置
 */
function getUserSettings() {
  try {
    return wx.getStorageSync(STORAGE_KEYS.USER_SETTINGS) || {}
  } catch (error) {
    console.error('获取用户设置失败:', error)
    return {}
  }
}

/**
 * 保存生成历史记录
 * @param {Object} record 生成记录
 */
function saveGenerationRecord(record) {
  try {
    const history = getGenerationHistory()
    const newRecord = {
      ...record,
      timestamp: Date.now(),
      id: `gen_${Date.now()}`
    }
    
    history.unshift(newRecord)
    
    // 只保留最近50条记录
    if (history.length > 50) {
      history.splice(50)
    }
    
    wx.setStorageSync(STORAGE_KEYS.GENERATION_HISTORY, history)
    return true
  } catch (error) {
    console.error('保存生成历史失败:', error)
    return false
  }
}

/**
 * 获取生成历史记录
 * @returns {Array} 历史记录列表
 */
function getGenerationHistory() {
  try {
    return wx.getStorageSync(STORAGE_KEYS.GENERATION_HISTORY) || []
  } catch (error) {
    console.error('获取生成历史失败:', error)
    return []
  }
}

/**
 * 清除生成历史记录
 */
function clearGenerationHistory() {
  try {
    wx.removeStorageSync(STORAGE_KEYS.GENERATION_HISTORY)
    return true
  } catch (error) {
    console.error('清除生成历史失败:', error)
    return false
  }
}

/**
 * 获取存储信息
 * @returns {Object} 存储信息
 */
function getStorageInfo() {
  try {
    return wx.getStorageInfoSync()
  } catch (error) {
    console.error('获取存储信息失败:', error)
    return { keys: [], currentSize: 0, limitSize: 0 }
  }
}

module.exports = {
  STORAGE_KEYS,
  saveApiKey,
  getApiKey,
  clearApiKey,
  saveUserSettings,
  getUserSettings,
  saveGenerationRecord,
  getGenerationHistory,
  clearGenerationHistory,
  getStorageInfo
}
