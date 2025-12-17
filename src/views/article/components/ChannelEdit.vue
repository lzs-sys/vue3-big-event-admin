<script setup>
import { ref } from 'vue'
import { addArticleChannelApi, updateArticleChannelApi } from '@/api/article'


const dialogVisible = ref(false)

const open = (row) => {
  // 处理数据
  console.log(row)
  dialogVisible.value = true
  if (row && row.id) {
    formModel.value = { ...row }
  } else {
    formModel.value = {
      name: '',
      desc: ''
    }
  }
}

const formModel = ref({
  name: '',
  desc: ''
})

const rules = ref({
  name: [
    { required: true, message: '请输入分类名称', trigger: 'blur' },
    { min: 3, max: 10, message: '分类名称长度在 3 到 10 个字符', trigger: 'blur' }
  ],
  desc: [
    { required: true, message: '请输入分类描述', trigger: 'blur' },
    { min: 5, max: 30, message: '分类描述长度在 5 到 30 个字符', trigger: 'blur' }
  ]
})

const formRef = ref(null)

const emit = defineEmits(['submit'])
const onSubmit = async () => {
  await formRef.value.validate()
  if (formModel.value.id) {
    // 更新分类
    const res = await updateArticleChannelApi(formModel.value)
    if (res.code === 200) {
      ElMessage.success('更新分类成功')
      dialogVisible.value = false
    }
  } else {
    // 添加分类
    const res = await addArticleChannelApi(formModel.value)
    if (res.code === 200) {
      ElMessage.success('添加分类成功')
      dialogVisible.value = false
    }
  }
  emit('submit')
}

defineExpose({
  open
})
</script>

<template>
  <el-dialog v-model="dialogVisible" :title="formModel.id ? '编辑分类' : '添加分类'" width="500">
    <el-form :model="formModel" :rules="rules" ref="formRef" label-width="120px">
      <el-form-item label="分类名称" prop="name">
        <el-input v-model="formModel.name" placeholder="请输入分类名称" />
      </el-form-item>
      <el-form-item label="分类描述" prop="desc">
        <el-input v-model="formModel.desc" placeholder="请输入分类描述" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="onSubmit">
          确认
        </el-button>
      </div>
    </template>
  </el-dialog>

</template>
