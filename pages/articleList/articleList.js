// pages/articleList/articleList.js
Page({
  data: {
    type: '', // category 或 tag
    id: null,
    headerTitle: '',
    articleList: [],
    current: 1,
    hasMore: true,
    loading: false
  },

  onLoad(options) {
    if (options.type && options.id) {
      this.setData({
        type: options.type,
        id: options.id
      });
      
      // 设置页面标题
      let title = '';
      if (options.type === 'category') {
        title = '分类';
      } else if (options.type === 'tag') {
        title = '标签';
      }
      
      this.setData({
        headerTitle: title
      });
      
      wx.setNavigationBarTitle({
        title: title
      });
      
      // 加载文章列表
      this.loadArticles();
    }
  },

  // 加载文章列表
  loadArticles() {
    if (!this.data.hasMore) return;
    
    this.setData({ loading: true });
    
    let url = '';
    if (this.data.type === 'category') {
      url = `${getApp().globalData.baseURL}/articles/list/category/${this.data.id}`;
    } else if (this.data.type === 'tag') {
      url = `${getApp().globalData.baseURL}/articles/list/tag/${this.data.id}`;
    }
    
    wx.request({
      url: url,
      data: {
        current: this.data.current
      },
      success: (res) => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const newData = res.data.data.records || res.data.data;
          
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
      },
      fail: (err) => {
        console.error('获取文章列表失败:', err);
        this.setData({ loading: false });
        wx.showToast({
          title: '获取文章失败',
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