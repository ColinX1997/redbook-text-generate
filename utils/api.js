// utils/api.js
/**
 * API 工具类
 */

const CONFIG = {
  DEEPSEEK_API_URL: 'https://api.deepseek.com/v1/chat/completions',
  DEFAULT_MODEL: 'deepseek-chat',
  DEFAULT_TEMPERATURE: 0.7,
  DEFAULT_MAX_TOKENS: 1000
}

/**
 * 调用 DeepSeek API
 * @param {string} userContent 用户输入内容
 * @param {string} apiKey API密钥
 * @param {string} platform 平台类型
 * @returns {Promise} API响应
 */
function callDeepSeekAPI(userContent, apiKey, platform) {
  return new Promise((resolve, reject) => {
    const prompt = createPrompt(userContent, platform)

    wx.request({
      url: CONFIG.DEEPSEEK_API_URL,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      data: {
        model: CONFIG.DEFAULT_MODEL,
        messages: [
          {
            role: 'system',
            content: '你是一个专业的社交媒体内容创作专家,擅长创作吸引人的标题和描述。请严格按照JSON格式返回结果。'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: CONFIG.DEFAULT_TEMPERATURE,
        max_tokens: CONFIG.DEFAULT_MAX_TOKENS
      },
      timeout: 30000,
      success: (res) => {
        if (res.statusCode === 200 && res.data.choices && res.data.choices.length > 0) {
          try {
            const content = res.data.choices[0].message.content
            const result = parseResponse(content)
            resolve(result)
          } catch (error) {
            reject(new Error('解析响应失败: ' + error.message))
          }
        } else {
          reject(new Error(`API请求失败: ${res.statusCode} ${res.data?.error?.message || ''}`))
        }
      },
      fail: (error) => {
        console.error('API请求失败:', error)
        reject(new Error('网络请求失败，请检查网络连接和API密钥'))
      }
    })
  })
}

/**
 * 创建提示词
 * @param {string} userContent 用户内容
 * @param {string} platform 平台类型
 * @returns {string} 提示词
 */
function createPrompt(userContent, platform) {
  const platformConfig = {
    xiaohongshu: {
      name: '小红书',
      style: '年轻时尚、生活化、有趣',
      titleLength: '15-20字',
      descriptionLength: '100-200字',
      hashtags: '3-5个热门标签'
    },
    douyin: {
      name: '抖音',
      style: '短小精悍、有趣搞笑、容易记忆',
      titleLength: '10-15字',
      descriptionLength: '50-100字',
      hashtags: '3-5个热门标签'
    },
    weibo: {
      name: '微博',
      style: '简洁明了、有话题性',
      titleLength: '15-25字',
      descriptionLength: '100-140字',
      hashtags: '2-4个话题标签'
    }
  }

  const config = platformConfig[platform] || platformConfig.xiaohongshu

  return `
请根据以下内容为${config.name}平台生成吸引人的标题和描述：

用户内容：${userContent}

要求：
1. 风格：${config.style}
2. 标题长度：${config.titleLength}
3. 描述长度：${config.descriptionLength}
4. 标签数量：${config.hashtags}

请参考热门博主的写作风格,生成能够吸引用户点击和互动的内容。

请严格按照以下JSON格式返回：
{
  "title": "吸引人的标题",
  "description": "详细描述内容,包含情感表达和互动引导",
  "hashtags": ["#标签1", "#标签2", "#标签3"]
}

只返回JSON格式,不要包含其他文字说明。
  `
}

/**
 * 解析API响应
 * @param {string} content API返回的内容
 * @returns {Object} 解析后的结果
 */
function parseResponse(content) {
  try {
    // 提取JSON内容
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error('无法找到JSON格式的响应')
    }

    const parsed = JSON.parse(jsonMatch[0])
    
    return {
      title: parsed.title || '生成的标题',
      description: parsed.description || '生成的描述',
      hashtags: parsed.hashtags || ['#精彩内容']
    }
  } catch (error) {
    console.error('解析响应失败:', error)
    // 返回默认内容
    return {
      title: '精彩内容标题',
      description: '这里是生成的精彩内容描述，请尝试重新生成或检查网络连接。',
      hashtags: ['#精彩内容', '#值得关注']
    }
  }
}

module.exports = {
  callDeepSeekAPI,
  createPrompt,
  parseResponse,
  CONFIG
}
