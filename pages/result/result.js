// pages/result/result.js
Page({
  data: {
    resultData: {
      title: '',
      description: '',
      hashtags: []
    },
    tagColors: [
      '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', 
      '#2196F3', '#00BCD4', '#009688', '#4CAF50',
      '#8BC34A', '#CDDC39', '#FFC107', '#FF9800'
    ]
  },

  onLoad(options) {
    if (options.data) {
      try {
        const resultData = JSON.parse(decodeURIComponent(options.data))
        this.setData({ resultData })
      } catch (error) {
        console.error('解析结果数据失败:', error)
        wx.showToast({
          title: '数据解析失败',
          icon: 'error'
        })
      }
    }
  },

  // 复制内容
  copyContent(e) {
    const { type, content } = e.currentTarget.dataset
    
    if (!content) {
      wx.showToast({
        title: '复制内容为空',
        icon: 'none'
      })
      return
    }

    wx.setClipboardData({
      data: content,
      success: () => {
        let typeName = ''
        switch(type) {
          case 'title': typeName = '标题'; break
          case 'description': typeName = '描述'; break
          case 'tag': typeName = '标签'; break
          default: typeName = '内容'
        }
        
        wx.showToast({
          title: `${typeName}已复制`,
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
  },

  // 复制所有标签
  copyAllTags() {
    const { hashtags } = this.data.resultData
    if (!hashtags || hashtags.length === 0) {
      wx.showToast({
        title: '没有标签可复制',
        icon: 'none'
      })
      return
    }

    const allTags = hashtags.join(' ')
    wx.setClipboardData({
      data: allTags,
      success: () => {
        wx.showToast({
          title: '所有标签已复制',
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
  },

  // 重新生成内容
  regenerateContent() {
    wx.showModal({
      title: '重新生成',
      content: '确定要重新生成内容吗？将使用相同的输入参数',
      success: (res) => {
        if (res.confirm) {
          wx.navigateBack()
        }
      }
    })
  },

  // 返回首页
  backToHome() {
    wx.navigateBack()
  },

  // 分享功能
  onShareAppMessage() {
    return {
      title: 'Colins AI内容生成 - 让AI帮你创作吸引人的社交媒体内容',
      path: '/pages/index/index'
    }
  },

  onShareTimeline() {
    return {
      title: 'Colins AI内容生成 - 让AI帮你创作吸引人的社交媒体内容'
    }
  }
})
