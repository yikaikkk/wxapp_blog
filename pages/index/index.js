// pages/index/index.js
const app = getApp();
const { config } = require('process');
const request = require('../../utils/request/request.js');
Page({
  data: {
    blogInfo: {},
    articleList: [],
    talkList: [],
    current: 1,
    hasMore: true,
    loading: false,
    typedText: '',
    runTime: '',
    showSidebar: true,
    qqUrl: '',
    githubUrl: '',
    giteeUrl: ''
  },

  onLoad() {
    // 获取博客信息
    this.getBlogInfo();
    // 获取首页说说
    this.listHomeTalks();
    // 获取文章列表
    this.loadArticles();
    // 开始运行时间计时器
    this.startRunTimer();
  },

  onUnload() {
    // 清除定时器
    if (this.runTimer) {
      clearInterval(this.runTimer);
    }
  },

  // 获取博客信息
  getBlogInfo() {
    // 从全局数据或本地存储获取博客信息
    const blogInfo = app.globalData.blogInfo || wx.getStorageSync('blogInfo');
    
    if (blogInfo) {
      this.setData({
        blogInfo: blogInfo,
        qqUrl: blogInfo.websiteConfig.qq ? `http://wpa.qq.com/msgrd?v=3&uin=${blogInfo.websiteConfig.qq}&site=qq&menu=yes` : '',
        githubUrl: blogInfo.websiteConfig.github || '',
        giteeUrl: blogInfo.websiteConfig.gitee || ''
      });
    } else {
      // 如果没有缓存，则请求API
      request.get('/')
        .then(res => {
          if (res.statusCode === 200 && res.data.code === 200) {
            const data = res.data.data;
            this.setData({
              blogInfo: data,
              qqUrl: data.websiteConfig.qq ? `http://wpa.qq.com/msgrd?v=3&uin=${data.websiteConfig.qq}&site=qq&menu=yes` : '',
              githubUrl: data.websiteConfig.github || '',
              giteeUrl: data.websiteConfig.gitee || ''
            });
            // 存储到全局数据和本地存储
            app.globalData.blogInfo = data;
            wx.setStorageSync('blogInfo', data);
          }
        })
        .catch(err => {
          console.error('获取博客信息失败:', err);
          wx.showToast({
            title: '获取博客信息失败',
            icon: 'none'
          });
        });
    }
  },

  // 获取首页说说
  listHomeTalks() {
    wx.request({
      url: config.baseURL + '/talks',
      method: 'GET',
      data: {
        current: 1,
        size: 5,
        status: 1,
        orderByDesc: 'createTime'
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data.flag) {
          this.setData({
            talkList: res.data.data.records || []
          });
        } else {
          console.error('获取说说失败:', res.data.message);
        }
      },
      fail: (err) => {
        console.error('获取说说失败:', err);
      }
    });
  },

  // 加载文章列表
  loadArticles() {
    if (!this.data.hasMore) return;
    
    this.setData({ loading: true });
    
    request.get('/articles/all', {
      current: this.data.current
    })
    .then(res => {
      if (res.statusCode === 200 && res.data.code === 200) {
        const newData = res.data.data;
          
          // 处理文章内容，去除markdown标签
          newData.forEach(item => {
            // 简化处理，实际应该使用markdown解析库
            item.articleContent = item.articleContent
              .replace(/<\/?[^>]*>/g, '')
              .replace(/[|]*\n/, '')
              .replace(/&npsp;/gi, '');
          });
          
          this.setData({
            articleList: this.data.articleList.concat(newData),
            current: this.data.current + 1,
            hasMore: newData.length > 0,
            loading: false
          });
        }
    })
    .catch(err => {
      console.error('获取文章列表失败:', err);
      this.setData({ loading: false });
      wx.showToast({
        title: '获取文章失败',
        icon: 'none'
      });
    });
  },

  // 计算运行时间
  calculateRunTime() {
    const blogInfo = this.data.blogInfo;
    if (!blogInfo || !blogInfo.websiteConfig || !blogInfo.websiteConfig.websiteCreateTime) return;
    
    const createTime = new Date(blogInfo.websiteConfig.websiteCreateTime).getTime();
    const now = new Date().getTime();
    const timeDiff = now - createTime;
    
    const days = Math.floor(timeDiff / (24 * 60 * 60 * 1000));
    const hours = new Date().getHours();
    const minutes = new Date().getMinutes();
    const seconds = new Date().getSeconds();
    
    const runTime = `${days}天${hours}时${minutes}分${seconds}秒`;
    this.setData({ runTime });
  },

  // 开始运行时间计时器
  startRunTimer() {
    this.calculateRunTime();
    this.runTimer = setInterval(() => {
      this.calculateRunTime();
    }, 1000);
  },

  // 检查是否显示社交链接
  isShowSocial(social) {
    const blogInfo = this.data.blogInfo;
    if (!blogInfo || !blogInfo.websiteConfig || !blogInfo.websiteConfig.socialUrlList) return false;
    return blogInfo.websiteConfig.socialUrlList.includes(social);
  },

  // 打开社交链接
  openSocialUrl(e) {
    const url = e.currentTarget.dataset.url;
    if (url) {
      wx.navigateTo({
        url: `/pages/webview/webview?url=${encodeURIComponent(url)}`
      });
    }
  },

  // 页面滚动
  scrollDown() {
    // 在小程序中滚动到指定位置
    wx.pageScrollTo({
      scrollTop: 500,
      duration: 300
    });
  },

  // 导航到文章详情
  navigateToArticle(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/article/article?id=${id}`
    });
  },

  // 导航到分类
  navigateToCategory(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/articleList/articleList?type=category&id=${id}`
    });
  },

  // 导航到标签
  navigateToTag(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/articleList/articleList?type=tag&id=${id}`
    });
  },

  // 导航到归档
  navigateToArchives() {
    wx.navigateTo({
      url: '/pages/archive/archive'
    });
  },

  // 导航到分类列表
  navigateToCategories() {
    wx.navigateTo({
      url: '/pages/category/category'
    });
  },

  // 导航到标签列表
  navigateToTags() {
    wx.navigateTo({
      url: '/pages/tag/tag'
    });
  },

  // 添加到收藏
  addToFavorites() {
    wx.showToast({
      title: '请在浏览器中按 Ctrl+D 收藏',
      icon: 'none'
    });
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      articleList: [],
      current: 1,
      hasMore: true
    });
    this.loadArticles();
    wx.stopPullDownRefresh();
  },

  // 上拉加载更多
  onReachBottom() {
    this.loadArticles();
  }
})