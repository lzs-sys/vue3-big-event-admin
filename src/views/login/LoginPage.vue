<script setup>
import { User, Lock } from '@element-plus/icons-vue'
import { ref, watch } from 'vue'
import { useUserStore } from '@/stores/index'
import { useRouter } from 'vue-router'
// 关键：导入 mockRequest（确保路径正确）
import { mockRequest } from '@/utils/mockRequest'

const router = useRouter()
const isRegister = ref(false)
const formModel = ref({
  username: '',
  password: '',
  confirmPassword: ''
})

// 表单规则
const registerRules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 10, message: '用户名长度必须在 3 到 10 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9]{6,15}$/, message: '密码长度必须在 6 到 15 个字符，且只能包含字母和数字', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== formModel.value.password) {
          callback(new Error('两次密码输入不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
})

const loginRules = ref({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 10, message: '用户名长度必须在 3 到 10 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9]{6,15}$/, message: '密码长度必须在 6 到 15 个字符，且只能包含字母和数字', trigger: 'blur' }
  ]
})

const formRef = ref()
const isLoading = ref(false)
const userStore = useUserStore()

// 注册函数
// LoginPage.vue 中的 register 函数（修改后）
const register = async () => {
  try {
    isLoading.value = true
    // 1. 表单校验
    await formRef.value.validate()

    // 2. 仅调用注册接口
    const registerRes = await mockRequest(
      {
        username: formModel.value.username,
        password: formModel.value.password
      },
      '/api/register',
      'POST'
    )

    // 3. 从注册返回结果中提取核心信息（必须在构造用户信息前）
    const { token, userId, username } = registerRes.data

    // 4. 构造完整用户信息（和 mockRequest 中 newUserInfo 完全一致）
    const newUserInfo = {
      userId,
      username,
      nickname: username,
      email: '',
      avatar: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg',
      gender: '未知',
      phone: '123457891010',
      role: '普通用户',
      createTime: new Date().toISOString()
    }

    // 5. 优先用构造的信息更新 Pinia（避免依赖 localStorage 查找）
    userStore.setToken(token)
    userStore.setUserInfo(newUserInfo)

    ElMessage.success('注册成功！')
    // 6. 跳转到首页
    router.push('/')
  } catch (error) {
    // 明确错误提示（区分“用户名已存在”和其他错误）
    const errorMsg = error.message === '用户名已存在，请更换'
      ? error.message
      : '注册失败，请稍后重试'
    ElMessage.error(errorMsg)
    console.error('注册错误：', error)
  } finally {
    isLoading.value = false
  }
}
// 登录函数
const login = async () => {
  try {
    isLoading.value = true
    await formRef.value.validate()
    const loginRes = await mockRequest(
      { username: formModel.value.username, password: formModel.value.password },
      '/api/login',
      'POST'
    )
    userStore.setToken(loginRes.data.token)

    // 登录成功后获取用户信息（若失败，给出提示但不阻断跳转）
    try {
      const userInfoRes = await mockRequest(
        { token: loginRes.data.token },
        '/api/user/info',
        'GET'
      )
      userStore.setUserInfo(userInfoRes.data)
    } catch (infoError) {
      console.warn('登录后获取用户信息失败，使用默认信息', infoError)
      // 构造默认信息，避免页面显示异常
      userStore.setUserInfo({
        userId: loginRes.data.userId,
        username: loginRes.data.username,
        nickname: loginRes.data.username,
        avatar: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg',
        gender: '未知',
        phone: '123457891010',
        role: '普通用户'
      })
    }

    ElMessage.success('登录成功')
    router.push('/')
  } catch (error) {
    ElMessage.error(error.message || '登录失败，请检查用户名或密码')
    console.error('登录错误：', error)
  } finally {
    isLoading.value = false
  }
}
// 切换登录/注册表单时清空数据
watch(isRegister, () => {
  formModel.value = {
    username: '',
    password: '',
    confirmPassword: ''
  }
  // 重置表单校验状态
  if (formRef.value) {
    formRef.value.clearValidate()
  }
})
</script>

<template>
  <el-row class="login-page">
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- 注册表单 -->
      <el-form ref="formRef" :model="formModel" :rules="registerRules" size="large" autocomplete="off" v-if="isRegister"
        label-width="0px">
        <el-form-item>
          <h1>注册</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input v-model="formModel.username" :prefix-icon="User" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="formModel.password" :prefix-icon="Lock" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item prop="confirmPassword">
          <el-input v-model="formModel.confirmPassword" :prefix-icon="Lock" type="password"
            placeholder="请再次输入密码"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button @click="register" class="button" type="primary" auto-insert-space :loading="isLoading">
            注册
          </el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = false">← 返回</el-link>
        </el-form-item>
      </el-form>

      <!-- 登录表单 -->
      <el-form ref="formRef" :model="formModel" :rules="loginRules" size="large" autocomplete="off" v-else
        label-width="0px">
        <el-form-item>
          <h1>登录</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input v-model="formModel.username" :prefix-icon="User" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="formModel.password" :prefix-icon="Lock" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item class="flex">
          <div class="flex">
            <el-checkbox>记住我</el-checkbox>
            <el-link type="primary" :underline="false">忘记密码？</el-link>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button @click="login" class="button" type="primary" auto-insert-space :loading="isLoading">
            登录
          </el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = true">注册 →</el-link>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  background-color: #fff;

  .bg {
    background: url('@/assets/logo2.png') no-repeat 60% center / 240px auto,
      url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }

  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;
    padding: 0 20px;

    .button {
      width: 100%;
    }

    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    el-form-item {
      margin-bottom: 20px;

      &:last-of-type {
        margin-bottom: 0;
      }
    }

    h1 {
      text-align: center;
      font-size: 24px;
      font-weight: 600;
      margin-bottom: 10px;
    }
  }
}
</style>
