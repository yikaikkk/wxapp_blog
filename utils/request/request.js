// 网络请求封装

const config = require('../../config/config.js')

// 请求拦截器
function requestInterceptor(options) {
  // 添加token
  const token = wx.getStorageSync('token')
  if (token) {
    options.header = options.header || {}
    options.header['Authorization'] = 'Bearer ' + token
  }
  
  // 添加基础URL
  if (options.url && !options.url.startsWith('http')) {
    options.url = config.baseURL + options.url
  }
  
  return options
}

// 响应拦截器
function responseInterceptor(res) {
  // 处理特定的错误码
  switch (res.data.code) {
    case 401:
      // 未授权，跳转到登录页
      wx.navigateTo({
        url: config.pages.login
      })
      break
    case 500:
      // 服务器错误
      wx.showToast({
        title: '服务器错误',
        icon: 'none'
      })
      break
  }
  
  return res
}

// GET请求
function get(url, data = {}, options = {}) {
  return new Promise((resolve, reject) => {
    const requestOptions = requestInterceptor({
      url: url,
      method: 'GET',
      data: data,
      ...options
    })
    
    wx.request({
      ...requestOptions,
      success: (res) => {
        const interceptedRes = responseInterceptor(res)
        resolve(interceptedRes)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

// POST请求
function post(url, data = {}, options = {}) {
  return new Promise((resolve, reject) => {
    const requestOptions = requestInterceptor({
      url: url,
      method: 'POST',
      data: data,
      ...options
    })
    
    wx.request({
      ...requestOptions,
      success: (res) => {
        const interceptedRes = responseInterceptor(res)
        resolve(interceptedRes)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

// PUT请求
function put(url, data = {}, options = {}) {
  return new Promise((resolve, reject) => {
    const requestOptions = requestInterceptor({
      url: url,
      method: 'PUT',
      data: data,
      ...options
    })
    
    wx.request({
      ...requestOptions,
      success: (res) => {
        const interceptedRes = responseInterceptor(res)
        resolve(interceptedRes)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

// DELETE请求
function del(url, data = {}, options = {}) {
  return new Promise((resolve, reject) => {
    const requestOptions = requestInterceptor({
      url: url,
      method: 'DELETE',
      data: data,
      ...options
    })
    
    wx.request({
      ...requestOptions,
      success: (res) => {
        const interceptedRes = responseInterceptor(res)
        resolve(interceptedRes)
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

module.exports = {
  get,
  post,
  put,
  del
}