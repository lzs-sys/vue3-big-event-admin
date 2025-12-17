<script setup>
import { getArticleChannelListApi, deleteArticleChannelApi } from '@/api/article'
import { Delete, Edit } from '@element-plus/icons-vue'
import { ref } from 'vue'
import ChannelEdit from '@/views/article/components/ChannelEdit.vue'
import { ElMessage, ElMessageBox } from 'element-plus'


const channelList = ref([])
const loading = ref(false)
const channelEditRef = ref(null)

const getChannelList = async () => {
  loading.value = true
  const res = await getArticleChannelListApi()

  if (res.code === 200) {
    channelList.value = res.data.list
    loading.value = false
  }
}
getChannelList()


const handleEdit = (row) => {
  channelEditRef.value.open(row)
}
const handleDelete = async (row, index) => {
  console.log(row, index)
  await ElMessageBox.confirm('确认删除该分类吗？', '删除分类', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
  const res = await deleteArticleChannelApi({ id: row.id })
  if (res.code === 200) {
    ElMessage.success('删除分类成功')
    getChannelList()
  } else {
    ElMessage.error('删除分类失败')
  }
}

const handleAdd = () => {
  channelEditRef.value.open({})
}

const onSubmit = () => {
  getChannelList()
}

</script>

<template>
  <page-container title="文章分类">
    <template #extra>
      <el-button @click="handleAdd" type="primary" size="small">添加分类</el-button>
    </template>
    <el-table v-loading="loading" :data="channelList" style="width: 100%">
      <el-table-column type="index" label="序号" width="100" />
      <el-table-column prop="name" label="分类名称" />
      <el-table-column prop="desc" label="分类描述" />
      <el-table-column prop="createTime" label="创建时间" />
      <el-table-column label="操作" width="100">
        <template #default="{ row, $index }">
          <el-button type="primary" :icon="Edit" circle pinia size="small" @click="handleEdit(row, $index)">
          </el-button>
          <el-button type="danger" :icon="Delete" circle pinia size="small" @click="handleDelete(row, $index)">
          </el-button>
        </template>
      </el-table-column>

      <template #empty>
        <el-empty description="暂无数据" />
      </template>
    </el-table>

    <ChannelEdit ref="channelEditRef" @submit="onSubmit" />

  </page-container>
</template>
