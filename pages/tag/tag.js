// pages/tag/tag.js
Page({
  data: {
    tagList: []
  },

  onLoad() {
    this.getTags();
  },

  // 获取标签列表
  getTags() {
    wx.request({
      url: `${getApp().globalData.baseURL}/tags`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const tags = res.data.data;
          // 为每个标签添加随机字体大小和颜色
          const colors = ['#49b1f5', '#ff7242', '#5cce69', '#f6c343', '#9c6bff'];
          tags.forEach(tag => {
            tag.fontSize = Math.floor(Math.random() * 10) + 24; // 24-34rpx
            tag.color = colors[Math.floor(Math.random() * colors.length)];
          });
          
          this.setData({
            tagList: tags
          });
        }
      },
      fail: (err) => {
        console.error('获取标签列表失败:', err);
        wx.showToast({
          title: '获取标签列表失败',
          icon: 'none'
        });
      }
    });
  },

  // 导航到文章列表
  navigateToArticleList(e) {
    const id = e.currentTarget.dataset.id;
    const type = e.currentTarget.dataset.type;
    wx.navigateTo({
      url: `/pages/articleList/articleList?type=${type}&id=${id}`
    });
  }
})