// pages/photo/photo.js
Page({
  data: {
    albumId: null,
    albumName: '',
    photoList: []
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        albumId: options.id
      });
      this.getAlbumInfo(options.id);
      this.getPhotos(options.id);
    }
  },

  // 获取相册信息
  getAlbumInfo(id) {
    wx.request({
      url: `${getApp().globalData.baseURL}/albums/${id}`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            albumName: res.data.data.albumName
          });
          
          wx.setNavigationBarTitle({
            title: res.data.data.albumName
          });
        }
      },
      fail: (err) => {
        console.error('获取相册信息失败:', err);
      }
    });
  },

  // 获取照片列表
  getPhotos(albumId) {
    wx.request({
      url: `${getApp().globalData.baseURL}/albums/${albumId}/photos`,
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            photoList: res.data.data
          });
        }
      },
      fail: (err) => {
        console.error('获取照片列表失败:', err);
        wx.showToast({
          title: '获取照片列表失败',
          icon: 'none'
        });
      }
    });
  },

  // 预览图片
  previewImage(e) {
    const url = e.currentTarget.dataset.url;
    const urls = this.data.photoList.map(item => item.photoSrc);
    
    wx.previewImage({
      current: url,
      urls: urls
    });
  }
})