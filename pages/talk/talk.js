// pages/talk/talk.js
const request = require('../../utils/request/request.js');

Page({
  data: {
    talkList: [],
    current: 1,
    hasMore: true,
    loading: false
  },

  onLoad() {
    this.loadTalks();
  },

  // 加载说说列表
  loadTalks() {
    if (!this.data.hasMore) return;
    
    this.setData({ loading: true });
    
    request.get('/talks/list', {
      current: this.data.current
    })
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const newData = res.data.data.records || res.data.data;
          
          this.setData({
            talkList: this.data.talkList.concat(newData),
            current: this.data.current + 1,
            hasMore: newData.length > 0,
            loading: false
          });
        }
      })
      .catch(err => {
        console.error('获取说说列表失败:', err);
        this.setData({ loading: false });
        wx.showToast({
          title: '获取说说失败',
          icon: 'none'
        });
      });
  },

  // 点赞说说
  likeTalk(e) {
    const talkId = e.currentTarget.dataset.id;
    const talkIndex = this.data.talkList.findIndex(item => item.id === talkId);
    
    if (talkIndex === -1) return;
    
    const talk = this.data.talkList[talkIndex];
    const isLike = !talk.isLike;
    
    request.post(`/talks/info/${talkId}/like`)
      .then(res => {
        if (res.statusCode === 200 && res.data.code === 200) {
          const likeCount = isLike ? talk.likeCount + 1 : talk.likeCount - 1;
          
          // 更新说说列表中的数据
          const talkList = this.data.talkList;
          talkList[talkIndex].isLike = isLike;
          talkList[talkIndex].likeCount = likeCount;
          
          this.setData({
            talkList: talkList
          });
          
          wx.showToast({
            title: isLike ? '点赞成功' : '取消点赞',
            icon: 'success'
          });
        }
      })
      .catch(err => {
        console.error('点赞说说失败:', err);
        wx.showToast({
          title: '操作失败',
          icon: 'none'
        });
      });
  },

  // 导航到说说详情
  navigateToTalkInfo(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/talkInfo/talkInfo?id=${id}`
    });
  },

  // 预览图片
  previewImage(e) {
    const current = e.currentTarget.dataset.current;
    const urls = e.currentTarget.dataset.urls;
    
    wx.previewImage({
      current: current,
      urls: urls
    });
  },

  // 下拉刷新
  onPullDownRefresh() {
    this.setData({
      talkList: [],
      current: 1,
      hasMore: true
    });
    this.loadTalks();
    wx.stopPullDownRefresh();
  },

  // 上拉加载更多
  onReachBottom() {
    this.loadTalks();
  }
})