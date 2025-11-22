// pages/webview/webview.js
Page({
  data: {
    url: ''
  },

  onLoad(options) {
    if (options.url) {
      // 解码URL
      const decodedUrl = decodeURIComponent(options.url);
      this.setData({
        url: decodedUrl
      });
    }
  }
})