// pages/login/login.js
Page({
  data: {
    username: '',
    password: ''
  },

  // 用户名输入
  onUsernameInput(e) {
    this.setData({
      username: e.detail.value
    });
  },

  // 密码输入
  onPasswordInput(e) {
    this.setData({
      password: e.detail.value
    });
  },

  // 登录
  login() {
    if (!this.data.username.trim()) {
      wx.showToast({
        title: '请输入用户名/邮箱',
        icon: 'none'
      });
      return;
    }
    
    if (!this.data.password) {
      wx.showToast({
        title: '请输入密码',
        icon: 'none'
      });
      return;
    }
    
    wx.request({
      url: `${getApp().globalData.baseURL}/login`,
      method: 'POST',
      data: {
        username: this.data.username,
        password: this.data.password
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          // 登录成功
          const userInfo = res.data.data;
          
          // 存储用户信息
          const app = getApp();
          app.globalData.userInfo = userInfo;
          wx.setStorageSync('userInfo', userInfo);
          
          wx.showToast({
            title: '登录成功',
            icon: 'success'
          });
          
          // 返回上一页或跳转到个人中心
          wx.navigateBack({
            delta: 1
          });
        } else {
          wx.showToast({
            title: res.data.message || '登录失败',
            icon: 'none'
          });
        }
      },
      fail: (err) => {
        console.error('登录失败:', err);
        wx.showToast({
          title: '登录失败',
          icon: 'none'
        });
      }
    });
  },

  // QQ登录
  loginWithQQ() {
    wx.navigateTo({
      url: '/pages/oauth/qq'
    });
  },

  // 微博登录
  loginWithWeibo() {
    wx.navigateTo({
      url: '/pages/oauth/weibo'
    });
  },

  // 导航到注册页面
  navigateToRegister() {
    wx.navigateTo({
      url: '/pages/register/register'
    });
  }
})