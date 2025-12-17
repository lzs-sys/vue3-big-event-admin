<script setup>
import { ref } from 'vue'
import ChannelSelect from './ChannelSelect.vue'
import { Plus } from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { addArticleApi, getArticleDetailApi, updateArticleApi } from '@/api/article.js'
const visibleDrawer = ref(false)
// 表单校验
const formRules = ref({
  title: [{ required: true, message: '请输入文章标题', trigger: 'blur' }],
  categoryId: [{ required: true, message: '请选择文章分类', trigger: 'change' }],
  content: [{ required: true, message: '请输入文章内容', trigger: 'blur' }],
  coverImg: [{ required: true, message: '请上传封面图片', trigger: 'change' }],
})
const formRef = ref(null)
const formModel = ref({
  title: '',
  content: '',
  categoryId: '',
  coverImg: '',
  status: ''
})

// 图片上传
const imgUrl = ref('')
const onSelectFile = (file) => {
  const reader = new FileReader()
  reader.readAsDataURL(file.raw)
  reader.onload = (e) => {
    imgUrl.value = e.target.result
    formModel.value.coverImg = imgUrl.value
  }
}

// 提交
const emit = defineEmits(['success'])
const onPublish = async (status) => {
  // 校验表单
  await formRef.value.validate()
  // 将状态存入formModel
  formModel.value.status = status
  // 发请求
  if (!formModel.value.id) {
    // 添加文章
    await addArticleApi(formModel.value)
    ElMessage.success('文章添加成功')
    visibleDrawer.value = false
    // 通知父组件刷新列表
    emit('success', 'add')

  } else {
    // 编辑文章
    await updateArticleApi(formModel.value)
    ElMessage.success('文章编辑成功')
    visibleDrawer.value = false
    // 通知父组件刷新列表
    emit('success', 'update')
  }
}
const editorRef = ref(null)
const open = async (row) => {
  visibleDrawer.value = true
  if (row && row.id) {
    // 获取文章详情
    const res = await getArticleDetailApi({ id: row.id })
    console.log(res)
    formModel.value = {
      id: res.data.id,
      title: res.data.title,
      content: res.data.content,
      categoryId: res.data.categoryId,
      coverImg: res.data.coverImg,
      status: res.data.status
    }
    imgUrl.value = res.data.coverImg
    // 设置文本编辑器内容
    editorRef.value.setHTML(res.data.content)
  } else {
    // 重置表单数据而图像和文本编辑器需要手动清空
    formModel.value = {
      title: '',
      content: '',
      categoryId: '',
      coverImg: '',
      status: ''
    }
    imgUrl.value = ''
    // 清空文本编辑器内容
    editorRef.value.setHTML('')
  }
}

defineExpose({
  open
})
</script>

<template>
  <el-drawer v-model="visibleDrawer" :title="formModel.categoryId ? '编辑文章' : '添加文章'" direction="rtl" size="50%">
    <el-form :model="formModel" ref="formRef" :rules="formRules" label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入文章标题" />
      </el-form-item>
      <el-form-item label="文章分类" prop="categoryId">
        <channel-select v-model="formModel.categoryId" width="100%"></channel-select>
      </el-form-item>
      <el-form-item label="文章封面" prop="coverImg">
        <el-upload class="avatar-uploader" :show-file-list="false" :auto-upload="false" :on-change="onSelectFile">
          <img v-if="imgUrl" :src="imgUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
          <quill-editor theme="snow" v-model:content="formModel.content" content-type="html" ref="editorRef" />
        </div>
      </el-form-item>
      <el-form-item>
        <el-button @click="onPublish('已发布')" type="primary">发布</el-button>
        <el-button @click="onPublish('草稿')" type="info">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>
<style scoped lang="scss">
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }

    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }

    .el-upload:hover {
      border-color: var(--el-color-primary);
    }

    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}

.editor {
  width: 100%;

  :deep(.ql-container) {
    height: 200px;
  }
}
</style>
