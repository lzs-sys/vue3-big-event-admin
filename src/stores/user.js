import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useUserInfoApi } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  // 1. Token 相关
  const token = ref('')
  const setToken = (newToken) => {
    token.value = newToken
  }
  const removeToken = () => {
    token.value = ''
  }

  // 2. 用户信息相关
  const userInfo = ref({})

  // 手动设置用户信息（新增：用于注册/登录后直接同步用户信息）
  const setUserInfo = (newInfo) => {
    userInfo.value = newInfo
  }

  // 获取用户信息（修复语法错误 + 优化逻辑）
  const getUserInfo = async (params) => {
    try {
      const res = await useUserInfoApi(params)
      if (res.code === 200) {
        userInfo.value = res.data // 接口成功，赋值用户信息
        return res.data // 返回用户信息，方便调用处使用
      } else {
        userInfo.value = {}
        console.error('获取用户信息失败：', res.message)
        return null
      }
    } catch (error) {
      userInfo.value = {}
      console.error('获取用户信息接口异常：', error.message)
      return null
    }
  }

  // 清空用户信息
  const clearUser = () => {
    userInfo.value = {}
  }

  // 退出登录（新增：一键清空 token + 用户信息）
  const logout = () => {
    removeToken()
    clearUser()
  }

  return {
    token,
    setToken,
    removeToken,
    userInfo,
    setUserInfo, // 暴露手动设置方法
    getUserInfo,
    clearUser,
    logout // 暴露退出登录方法
  }
}, {
  persist: {
    key: 'user-store',
    paths: ['token', 'userInfo'],
    storage: window.localStorage
  }
})
