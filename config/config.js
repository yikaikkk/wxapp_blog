// 全局配置文件

const config = {
  // API基础URL
  baseURL: 'http://localhost:8080',
  
  // 分页配置
  pageSize: 10,
  
  // 缓存配置
  cache: {
    blogInfo: 'blogInfo',
    userInfo: 'userInfo'
  },
  
  // 社交链接
  social: {
    qq: 'qq',
    github: 'github',
    gitee: 'gitee'
  },
  
  // 页面配置
  pages: {
    index: '/pages/index/index',
    article: '/pages/article/article',
    archive: '/pages/archive/archive',
    album: '/pages/album/album',
    photo: '/pages/photo/photo',
    talk: '/pages/talk/talk',
    talkInfo: '/pages/talkInfo/talkInfo',
    tag: '/pages/tag/tag',
    category: '/pages/category/category',
    articleList: '/pages/articleList/articleList',
    link: '/pages/link/link',
    about: '/pages/about/about',
    message: '/pages/message/message',
    user: '/pages/user/user',
    login: '/pages/login/login',
    webview: '/pages/webview/webview'
  }
}

module.exports = config