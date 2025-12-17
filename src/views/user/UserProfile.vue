<script setup>
import { ref } from 'vue'
import PageContainer from '@/components/PageContainer.vue'
import { useUserStore } from '@/stores/user.js'
import { updateUserInfoApi } from '@/api/user.js'
const { userInfo: { userId, username, nickname, email } } = useUserStore()

// 表单实例引用
const formRef = ref(null)

// 使用仓库的用户信息初始化表单数据
const form = ref({
  username,
  nickname,
  email,
  userId
})

// 表单校验规则
const validationRules = ref({
  nickname: [
    { required: true, message: '用户昵称不能为空', trigger: 'blur' },
    { min: 2, max: 10, message: '用户昵称长度必须在2-10位之间', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '用户邮箱不能为空', trigger: 'blur' },
    { type: 'email', message: '请输入正确格式的邮箱', trigger: 'blur' }
  ]
})

// 提交表单处理
const handleSubmit = async () => {
  // 表单校验
  await formRef.value.validate()
  // 校验通过，执行提交逻辑
  const res = await updateUserInfoApi(form.value)
  const userStore = useUserStore()
  userStore.userInfo = res.data
  ElMessage.success('修改提交成功！')
}

</script>

<template>
  <PageContainer title="用户信息">
    <el-form :model="form" :rules="validationRules" ref="formRef" label-width="100px" class="user-form">
      <!-- 登录名称（禁用状态） -->
      <el-form-item label="登录名称" prop="username">
        <el-input v-model="form.username" :disabled="true" placeholder="登录名称不可修改" />
      </el-form-item>

      <!-- 用户昵称（带校验） -->
      <el-form-item label="用户昵称" prop="nickname">
        <el-input v-model="form.nickname" placeholder="请输入2-10位字符" />
      </el-form-item>

      <!-- 用户邮箱（带校验） -->
      <el-form-item label="用户邮箱" prop="email">
        <el-input v-model="form.email" type="email" placeholder="请输入正确格式的邮箱" />
      </el-form-item>

      <!-- 提交按钮 -->
      <el-form-item>
        <el-button type="primary" @click="handleSubmit">提交修改</el-button>
      </el-form-item>
    </el-form>
  </PageContainer>
</template>

<style scoped>
.user-form {
  max-width: 500px;
  margin: 20px;
  padding: 20px;
  border: 1px solid #e6e6e6;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.el-form-item {
  margin-bottom: 20px;
}
</style>
