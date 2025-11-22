// pages/archive/archive.js
Page({
  data: {
    archiveList: [],
    articleCount: 0
  },

  onLoad() {
    this.getArchives();
  },

  // 获取归档数据
  getArchives() {
    wx.request({
      url: `${getApp().globalData.baseURL}/articles/list/archives`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const data = res.data.data;
          this.setData({
            archiveList: data,
            articleCount: data.reduce((total, year) => {
              return total + year.articles.reduce((yearTotal, month) => {
                return yearTotal + month.articles.length;
              }, 0);
            }, 0)
          });
        }
      },
      fail: (err) => {
        console.error('获取归档数据失败:', err);
        wx.showToast({
          title: '获取归档数据失败',
          icon: 'none'
        });
      }
    });
  },

  // 导航到文章详情
  navigateToArticle(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/article/article?id=${id}`
    });
  }
})