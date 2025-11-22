// pages/album/album.js
Page({
  data: {
    albumList: []
  },

  onLoad() {
    this.getAlbums();
  },

  // 获取相册列表
  getAlbums() {
    wx.request({
      url: `${getApp().globalData.baseURL}/albums`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            albumList: res.data.data
          });
        }
      },
      fail: (err) => {
        console.error('获取相册列表失败:', err);
        wx.showToast({
          title: '获取相册列表失败',
          icon: 'none'
        });
      }
    });
  },

  // 导航到照片页面
  navigateToPhoto(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/photo/photo?id=${id}`
    });
  }
})