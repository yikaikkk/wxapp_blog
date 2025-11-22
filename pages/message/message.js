// pages/message/message.js
const request = require('../../utils/request/request.js');

Page({
  data: {
    messages: [],
    messageContent: '',
    current: 1,
    hasMore: true,
    loading: false
  },

  onLoad() {
    this.loadMessages();
  },

  // 加载留言列表
  loadMessages() {
    if (!this.data.hasMore) return;
    
    this.setData({ loading: true });
    
    request.get('/messages', {
      current: this.data.current
    })
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const newData = res.data.data.records || res.data.data;
          
          this.setData({
            messages: this.data.messages.concat(newData),
            current: this.data.current + 1,
            hasMore: newData.length > 0,
            loading: false
          });
        }
      })
      .catch(err => {
        console.error('获取留言列表失败:', err);
        this.setData({ loading: false });
        wx.showToast({
          title: '获取留言失败',
          icon: 'none'
        });
      });
  },

  // 留言输入
  onMessageInput(e) {
    this.setData({
      messageContent: e.detail.value
    });
  },

  // 提交留言
  submitMessage() {
    if (!this.data.messageContent.trim()) {
      wx.showToast({
        title: '请输入留言内容',
        icon: 'none'
      });
      return;
    }
    
    request.post('/messages', {
      content: this.data.messageContent
    })
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          wx.showToast({
            title: '留言成功',
            icon: 'success'
          });
          
          // 清空输入框
          this.setData({
            messageContent: ''
          });
          
          // 重新加载留言
          this.setData({
            messages: [],
            current: 1,
            hasMore: true
          });
          this.loadMessages();
        }
      })
      .catch(err => {
        console.error('留言失败:', err);
        wx.showToast({
          title: '留言失败',
          icon: 'none'
        });
      });
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      messages: [],
      current: 1,
      hasMore: true
    });
    this.loadMessages();
    wx.stopPullDownRefresh();
  },

  // 上拉加载更多
  onReachBottom() {
    this.loadMessages();
  }
})