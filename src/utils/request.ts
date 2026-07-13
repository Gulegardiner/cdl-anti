import Taro from '@tarojs/taro'

// 后端基础地址（对应参考项目的 VITE_ZEROTIER_IP:10021/app-api）
const BASE_URL = 'http://192.168.192.222:10021/app-api'

// 定义请求配置的接口
interface AjaxOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'get' | 'post' | 'put' | 'delete'
  url: string
  data?: any
  params?: any
  headers?: Record<string, string>
  responseType?: 'text' | 'arraybuffer'
}

// 清空登录
function clearLogin(msg: string) {
  Taro.showToast({
    title: msg || '登录已过期',
    icon: 'none',
  })
  Taro.removeStorageSync('token')
  Taro.removeStorageSync('userinfor')
}

/**
 * 封装请求函数：使用 Taro.request
 * 参考项目：E:\vite_vue3_ts_project\src\utils\request.ts
 */
export function ajax(options: AjaxOptions): Promise<any> {
  return new Promise((resolve, reject) => {
    // 获取 token
    const token = Taro.getStorageSync('token')
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers,
    }
    if (token) {
      headers['Authorization'] = token
    }

    // 处理 URL 参数
    let url = BASE_URL + options.url
    if (options.params) {
      const queryString = Object.keys(options.params)
        .filter(key => options.params[key] !== undefined && options.params[key] !== null)
        .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(options.params[key])}`)
        .join('&')
      if (queryString) {
        url += (url.includes('?') ? '&' : '?') + queryString
      }
    }

    Taro.request({
      url,
      method: (options.method?.toUpperCase() || 'GET') as any,
      data: options.data || {},
      header: headers,
      timeout: 200000,
      responseType: options.responseType as any || 'text',
      success: (response) => {
        const statusCode = response.statusCode
        const res = response.data as any

        if (options.responseType === 'arraybuffer') {
          resolve(res)
          return
        }

        // HTTP 状态码判断
        if (statusCode === 200 || statusCode === 204) {
          // 业务状态码判断
          if (res.status === 200) {
            // 检查 token 更新
            const newToken = response.header?.['authorization'] || response.header?.['Authorization']
            if (newToken) {
              res.token = newToken
            }
            resolve(res)
          } else if (res.status === 401) {
            clearLogin(res.message)
            reject(res.message)
          } else {
            reject(res.message || '请求失败')
          }
        } else if (statusCode === 401) {
          clearLogin('登录已过期')
          reject('登录已过期')
        } else {
          reject(res.message || `请求失败，状态码：${statusCode}`)
        }
      },
      fail: (error) => {
        console.error('请求失败:', error)
        reject(error.errMsg || '网络请求失败')
      },
    })
  })
}
