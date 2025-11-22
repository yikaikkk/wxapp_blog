// app.js
const request = require('./utils/request/request.js');

App({
  onLaunch() {
    // 获取博客信息
    this.getBlogInfo();
    // 上传访客信息
    this.reportVisitor();
  },
  
  onShow() {
    // 小程序启动或从后台进入前台时触发
    console.log('小程序启动');
  },
  
  onHide() {
    // 小程序从前台进入后台时触发
    console.log('小程序隐藏');
  },
  
  onError(msg) {
    // 小程序发生脚本错误时触发
    console.error('小程序错误:', msg);
  },
  
  globalData: {
    blogInfo: null,
    userInfo: null
  },
  
  // 获取博客信息
  getBlogInfo() {
    request.get('/')
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.globalData.blogInfo = res.data.data;
          // 将博客信息存储到本地
          wx.setStorageSync('blogInfo', res.data.data);
        }
      })
      .catch(err => {
        console.error('获取博客信息失败:', err);
      });
  },

  // 上传访客信息
  reportVisitor() {
    request.post('/report')
      .then(res => {
        console.log('访客信息上报成功');
      })
      .catch(err => {
        console.error('访客信息上报失败:', err);
      });
  }
})