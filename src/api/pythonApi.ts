import { ajax } from '@/utils/request'

enum API {
  pythonApi_douyin_author_info = '/pythonApi/douyin_author_info',
}

/**
 * 获取抖音作者信息
 * 参考：E:\vite_vue3_ts_project\src\api\pythonApi\index.ts
 */
export const getDouyin_author_info = () => {
  return ajax({
    url: API.pythonApi_douyin_author_info,
  }).then((res) => {
    if (res.status === 200) {
      return Promise.resolve(res.data)
    } else {
      return Promise.resolve({})
    }
  }).catch((err) => {
    return Promise.reject(err)
  })
}
