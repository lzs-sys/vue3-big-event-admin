import axios from 'axios'
import { useUserStore } from '@/stores/index.js'
import { ElMessage } from 'element-plus'
import router from '@/router/index.js'

const baseURL = import.meta.env.VITE_BASE_URL
const instance = axios.create({
  baseURL,
  timeout: 10000,
})

instance.interceptors.request.use(
  (config) => {
    const token = useUserStore().token
    if (token) {
      config.headers.Authorization = token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

instance.interceptors.response.use(
  (response) => {
    if(response.data.code === 0) {
      return response.data
    }
    // 其他状态码，给错误提示
    ElMessage.error(response.data.message || '请求失败')
    return response
  },
  (error) => {
    //特殊状态码，给错误提示
    if(error.response.status === 401) {
      ElMessage.error('登录过期，请重新登录')
      userStore.removeToken()
      router.push('/login')
    }

    ElMessage.error(error.message || '请求失败')
    return Promise.reject(error)
  }
)

export default instance
