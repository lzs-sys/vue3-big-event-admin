import { mockRequest } from '@/utils/mockRequest'

// 获取文章分类列表
export const getArticleChannelListApi = (params) => {
  return mockRequest(params, '/api/article/channel/list', 'GET')
}
// 添加文章分类
export const addArticleChannelApi = (params) => {
  return mockRequest(params, '/api/article/channel/add', 'POST')
}
// 更新文章分类
export const updateArticleChannelApi = (params) => {
  return mockRequest(params, '/api/article/channel/update', 'PUT')
}
// 删除文章分类
export const deleteArticleChannelApi = (params) => {
  return mockRequest(params, '/api/article/channel/delete', 'DELETE');
}

// 获取文章列表
export const getArticleListApi = (params) => {
  return mockRequest(params, '/api/article/list', 'GET')
}

// 添加文章
export const addArticleApi = (data) => {
  return mockRequest(data, '/api/article/add', 'POST')
}

// 获取文章详情
export const getArticleDetailApi = (params) => {
  return mockRequest(params, '/api/article/get', 'GET')
}

// 更新文章
export const updateArticleApi = (data) => {
  return mockRequest(data, '/api/article/update', 'PUT')
}
