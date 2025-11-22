// pages/about/about.js
Page({
  data: {
    blogInfo: {},
    aboutContent: ''
  },

  onLoad() {
    this.getBlogInfo();
    this.getAboutContent();
  },

  // 获取博客信息
  getBlogInfo() {
    const app = getApp();
    const blogInfo = app.globalData.blogInfo || wx.getStorageSync('blogInfo');
    
    if (blogInfo) {
      this.setData({
        blogInfo: blogInfo
      });
    }
  },

  // 获取关于我页面内容
  getAboutContent() {
    wx.request({
      url: `${getApp().globalData.baseURL}/about`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            aboutContent: res.data.data
          });
        }
      },
      fail: (err) => {
        console.error('获取关于我内容失败:', err);
      }
    });
  }
})