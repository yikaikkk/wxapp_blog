// pages/category/category.js
Page({
  data: {
    categoryList: []
  },

  onLoad() {
    this.getCategories();
  },

  // 获取分类列表
  getCategories() {
    wx.request({
      url: `${getApp().globalData.baseURL}/categories`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            categoryList: res.data.data
          });
        }
      },
      fail: (err) => {
        console.error('获取分类列表失败:', err);
        wx.showToast({
          title: '获取分类列表失败',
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