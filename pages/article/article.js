// pages/article/article.js
const request = require('../../utils/request/request.js');

Page({
  data: {
    id: null,
    article: {},
    articleContent: '',
    isLiked: false,
    recommendArticles: [],
    comments: [],
    commentCount: 0,
    commentContent: ''
  },

  onLoad(options) {
    if (options.id) {
      this.setData({
        id: options.id
      });
      this.getArticle(options.id);
      this.getRecommendArticles(options.id);
      this.getComments(options.id);
    }
  },

  // 获取文章详情
  getArticle(id) {
    request.get(`/articles/info/${id}`)
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const article = res.data.data;
          this.setData({
            article: article,
            articleContent: article.articleContent,
            isLiked: article.isLiked || false
          });
          
          // 设置页面标题
          wx.setNavigationBarTitle({
            title: article.articleTitle
          });
        }
      })
      .catch(err => {
        console.error('获取文章详情失败:', err);
        wx.showToast({
          title: '获取文章失败',
          icon: 'none'
        });
      });
  },

  // 获取推荐文章
  getRecommendArticles(id) {
    request.get(`/articles/info/${id}/recommend`)
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            recommendArticles: res.data.data
          });
        }
      })
      .catch(err => {
        console.error('获取推荐文章失败:', err);
      });
  },

  // 获取评论列表
  getComments(articleId) {
    request.get('/comments', {
      articleId: articleId
    })
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          this.setData({
            comments: res.data.data.records,
            commentCount: res.data.data.total
          });
        }
      })
      .catch(err => {
        console.error('获取评论失败:', err);
      });
  },

  // 点赞文章
  likeArticle() {
    if (!this.data.id) return;
    
    request.post(`/articles/info/${this.data.id}/like`)
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const isLiked = !this.data.isLiked;
          const likeCount = isLiked ? this.data.article.likeCount + 1 : this.data.article.likeCount - 1;
          
          this.setData({
            isLiked: isLiked,
            'article.likeCount': likeCount
          });
          
          wx.showToast({
            title: isLiked ? '点赞成功' : '取消点赞',
            icon: 'success'
          });
        }
      })
      .catch(err => {
        console.error('点赞失败:', err);
        wx.showToast({
          title: '操作失败',
          icon: 'none'
        });
      });
  },

  // 分享文章
  shareArticle() {
    wx.showActionSheet({
      itemList: ['分享到朋友圈', '分享给朋友'],
      success: (res) => {
        if (res.tapIndex === 0) {
          // 分享到朋友圈
          wx.showToast({
            title: '分享到朋友圈',
            icon: 'none'
          });
        } else if (res.tapIndex === 1) {
          // 分享给朋友
          wx.showToast({
            title: '分享给朋友',
            icon: 'none'
          });
        }
      }
    });
  },

  // 评论输入
  onCommentInput(e) {
    this.setData({
      commentContent: e.detail.value
    });
  },

  // 提交评论
  submitComment() {
    if (!this.data.commentContent.trim()) {
      wx.showToast({
        title: '请输入评论内容',
        icon: 'none'
      });
      return;
    }
    
    request.post('/comments', {
      articleId: this.data.id,
      content: this.data.commentContent
    })
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          wx.showToast({
            title: '评论成功',
            icon: 'success'
          });
          
          // 清空输入框
          this.setData({
            commentContent: ''
          });
          
          // 重新加载评论
          this.getComments(this.data.id);
        }
      })
      .catch(err => {
        console.error('评论失败:', err);
        wx.showToast({
          title: '评论失败',
          icon: 'none'
        });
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