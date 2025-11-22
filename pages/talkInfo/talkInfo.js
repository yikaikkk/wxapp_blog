// pages/talkInfo/talkInfo.js
Page({
  data: {
    talkId: null,
    talk: {},
    comments: [],
    commentCount: 0,
    commentContent: ''
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        talkId: options.id
      });
      this.getTalkInfo(options.id);
      this.getComments(options.id);
    }
  },

  // 获取说说详情
  getTalkInfo(id) {
    wx.request({
      url: `${getApp().globalData.baseURL}/talks/info/${id}`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            talk: res.data.data
          });
          
          wx.setNavigationBarTitle({
            title: '说说详情'
          });
        }
      },
      fail: (err) => {
        console.error('获取说说详情失败:', err);
        wx.showToast({
          title: '获取说说详情失败',
          icon: 'none'
        });
      }
    });
  },

  // 获取评论列表
  getComments(talkId) {
    wx.request({
      url: `${getApp().globalData.baseURL}/comments/talk/${talkId}`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            comments: res.data.data.records,
            commentCount: res.data.data.total
          });
        }
      },
      fail: (err) => {
        console.error('获取评论失败:', err);
      }
    });
  },

  // 点赞说说
  likeTalk() {
    if (!this.data.talkId) return;
    
    wx.request({
      url: `${getApp().globalData.baseURL}/talks/info/${this.data.talkId}/like`,
      method: 'POST',
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const isLike = !this.data.talk.isLike;
          const likeCount = isLike ? this.data.talk.likeCount + 1 : this.data.talk.likeCount - 1;
          
          this.setData({
            'talk.isLike': isLike,
            'talk.likeCount': likeCount
          });
          
          wx.showToast({
            title: isLike ? '点赞成功' : '取消点赞',
            icon: 'success'
          });
        }
      },
      fail: (err) => {
        console.error('点赞说说失败:', err);
        wx.showToast({
          title: '操作失败',
          icon: 'none'
        });
      }
    });
  },

  // 评论输入
  onCommentInput(e) {
    this.setData({
      commentContent: e.detail.value
    });
  },

  // 提交评论
  submitComment() {
    if (!this.data.commentContent.trim()) {
      wx.showToast({
        title: '请输入评论内容',
        icon: 'none'
      });
      return;
    }
    
    wx.request({
      url: `${getApp().globalData.baseURL}/comments/talk`,
      method: 'POST',
      data: {
        talkId: this.data.talkId,
        content: this.data.commentContent
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          wx.showToast({
            title: '评论成功',
            icon: 'success'
          });
          
          // 清空输入框
          this.setData({
            commentContent: ''
          });
          
          // 重新加载评论
          this.getComments(this.data.talkId);
        }
      },
      fail: (err) => {
        console.error('评论失败:', err);
        wx.showToast({
          title: '评论失败',
          icon: 'none'
        });
      }
    });
  },

  // 预览图片
  previewImage(e) {
    const current = e.currentTarget.dataset.current;
    const urls = e.currentTarget.dataset.urls;
    
    wx.previewImage({
      current: current,
      urls: urls
    });
  }
})