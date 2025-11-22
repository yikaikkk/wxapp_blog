// pages/user/user.js
Page({
  data: {
    userInfo: {}
  },

  onLoad() {
    this.getUserInfo();
  },

  onShow() {
    this.getUserInfo();
  },

  // 获取用户信息
  getUserInfo() {
    const app = getApp();
    const userInfo = app.globalData.userInfo || wx.getStorageSync('userInfo');
    
    if (userInfo) {
      this.setData({
        userInfo: userInfo
      });
    } else {
      // 如果没有用户信息，跳转到登录页面
      wx.navigateTo({
        url: '/pages/login/login'
      });
    }
  },

  // 导航到我的文章
  navigateToMyArticles() {
    wx.navigateTo({
      url: '/pages/myArticles/myArticles'
    });
  },

  // 导航到我的评论
  navigateToMyComments() {
    wx.navigateTo({
      url: '/pages/myComments/myComments'
    });
  },

  // 导航到我的点赞
  navigateToMyLikes() {
    wx.navigateTo({
      url: '/pages/myLikes/myLikes'
    });
  },

  // 编辑资料
  editProfile() {
    wx.navigateTo({
      url: '/pages/editProfile/editProfile'
    });
  },

  // 修改密码
  changePassword() {
    wx.navigateTo({
      url: '/pages/changePassword/changePassword'
    });
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          const app = getApp();
          app.globalData.userInfo = null;
          wx.removeStorageSync('userInfo');
          
          wx.redirectTo({
            url: '/pages/login/login'
          });
        }
      }
    });
  }
})