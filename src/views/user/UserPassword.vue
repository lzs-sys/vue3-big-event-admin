<script setup>
import { ref } from 'vue'
import PageContainer from '@/components/PageContainer.vue'
import { updateUserPasswordApi } from '@/api/user'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'
// 表单数据绑定
const pwdForm = ref({
  old_pwd: '',
  new_pwd: '',
  re_pwd: ''
})

// 表单引用
const pwdFormRef = ref(null)
// 自定义校验1：原密码和新密码不能相同
const checkOldNewPwd = (rule, value, callback) => {
  if (value && pwdForm.value.old_pwd === value) {
    callback(new Error('新密码不能与原密码相同'))
  } else {
    callback()
  }
}

// 自定义校验2：新密码和确认密码必须相同
const checkNewRePwd = (rule, value, callback) => {
  if (value && pwdForm.value.new_pwd !== value) {
    callback(new Error('确认密码与新密码不一致'))
  } else {
    callback()
  }
}

// 表单校验规则
const pwdRules = ref({
  // 原密码校验
  old_pwd: [
    { required: true, message: '请输入原密码', trigger: 'blur' },
    { min: 6, max: 15, message: '原密码长度需在6-15位之间', trigger: 'blur' }
  ],
  // 新密码校验
  new_pwd: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 15, message: '新密码长度需在6-15位之间', trigger: 'blur' },
    { validator: checkOldNewPwd, trigger: 'blur' }
  ],
  // 确认密码校验
  re_pwd: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    { min: 6, max: 15, message: '确认密码长度需在6-15位之间', trigger: 'blur' },
    { validator: checkNewRePwd, trigger: 'blur' }
  ]
})


// 修改密码按钮事件
const router = useRouter()
const userStore = useUserStore()
const handleUpdatePwd = async () => {
  await pwdFormRef.value.validate()
  const userId = userStore.userInfo.userId
  await updateUserPasswordApi({
    userId: userId,
    old_pwd: pwdForm.value.old_pwd,
    new_pwd: pwdForm.value.new_pwd,
    re_pwd: pwdForm.value.re_pwd
  })
  ElMessage.success('密码修改成功')
  // 清空信息 并重新登录
  userStore.setToken('')
  userStore.clearUser()
  // 拦截登录
  router.push('/login')
}

// 重置按钮事件
const handleReset = () => {
  pwdFormRef.value.resetFields()
}

</script>

<template>
  <page-container title="修改密码">
    <el-form :model="pwdForm" :rules="pwdRules" ref="pwdFormRef" label-width="80px" class="pwd-form">
      <!-- 原密码 -->
      <el-form-item label="原密码" prop="old_pwd">
        <el-input v-model="pwdForm.old_pwd" type="password" placeholder="请输入原密码" />
      </el-form-item>

      <!-- 新密码 -->
      <el-form-item label="新密码" prop="new_pwd">
        <el-input v-model="pwdForm.new_pwd" type="password" placeholder="请输入新密码" />
      </el-form-item>

      <!-- 确认密码 -->
      <el-form-item label="确认密码" prop="re_pwd">
        <el-input v-model="pwdForm.re_pwd" type="password" placeholder="请确认新密码" />
      </el-form-item>

      <!-- 按钮行 -->
      <el-form-item>
        <el-button type="primary" @click="handleUpdatePwd">修改密码</el-button>
        <el-button @click="handleReset">重置</el-button>
      </el-form-item>
    </el-form>
  </page-container>
</template>

<style lang="scss" scoped>
.pwd-form {
  max-width: 400px;
  margin: 20px;
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 8px;
}
</style>
