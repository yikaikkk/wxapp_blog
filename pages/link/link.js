// pages/link/link.js
const request = require('../../utils/request/request.js');

Page({
  data: {
    friendLinkList: []
  },

  onLoad() {
    this.getFriendLinks();
  },

  // 获取友链列表
  getFriendLinks() {
    request.get('/links')
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            friendLinkList: res.data.data
          });
        }
      })
      .catch(err => {
        console.error('获取友链列表失败:', err);
        wx.showToast({
          title: '获取友链列表失败',
          icon: 'none'
        });
      });
  },

  // 打开链接
  openLink(e) {
    const url = e.currentTarget.dataset.url;
    if (url) {
      wx.navigateTo({
        url: `/pages/webview/webview?url=${encodeURIComponent(url)}`
      });
    }
  }
})