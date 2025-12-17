import { mockRequest } from '@/utils/mockRequest'

// 注册接口
export const registerApi = (params) => {
  return mockRequest(params, '/api/register', 'POST')
}

// 登录接口
export const loginApi = (params) => {
  return mockRequest(params, '/api/login', 'POST')
}

// 获取用户基本信息接口
export const useUserInfoApi = (params) => {
  return mockRequest(params, '/api/user/info', 'GET')
}

// 更新用户信息接口
export const updateUserInfoApi = (params) => {
  return mockRequest(params, '/api/user/update', 'PUT')
}

// 更新用户头像接口
export const updateUserAvatarApi = (params) => {
  return mockRequest(params, '/api/user/avatar', 'PATCH')
}

// 更新用户密码接口
export const updateUserPasswordApi = (params) => {
  return mockRequest(params, '/api/user/password', 'PATCH')
}
