<script setup>
import { Edit, Delete } from '@element-plus/icons-vue';
import { ref } from 'vue'
import ChannelSelect from './components/ChannelSelect.vue'
import { getArticleListApi } from '@/api/article'
import { formatTime } from '@/utils/format'
import ArticleEdit from './components/ArticleEdit.vue'

const articleList = ref([])
const total = ref(0)
const loding = ref(false)
// 定义请求参数对象
const params = ref({
  page: 1,
  pagesize: 5,
  id: '',
  status: ''
})
// 获取文章列表数据
const getArticleList = async () => {
  loding.value = true
  const res = await getArticleListApi(params.value)
  console.log(res)
  if (res.code === 200) {
    articleList.value = res.data.list
    total.value = res.data.total
  }
  loding.value = false
}
getArticleList()

// 监听分页变化
const handleSizeChange = (newSize) => {
  params.value.page = 1
  params.value.pagesize = newSize
  getArticleList()
}
// 监听当前页变化
const handleCurrentChange = (newPage) => {
  params.value.page = newPage
  getArticleList()
}

// 搜素按钮点击事件
const onSearch = () => {
  params.value.page = 1
  getArticleList()
}

// 删除逻辑
const onDelete = (row) => {
  console.log(row)
}
const articleEditRef = ref()
// 添加文章逻辑
const OnAddArticle = () => {
  articleEditRef.value.open()
}
// 编辑逻辑
const onEdit = (row) => {
  articleEditRef.value.open(row)
}

// 添加/编辑成功回调
const onSuccess = (status) => {
  if (status === 'add') {
    const lastPage = Math.ceil((total.value + 1) / params.value.pagesize)
    // 更新到最后一页
    params.value.page = lastPage
  }
  getArticleList()
}
</script>

<template>
  <page-container title="文章管理">
    <template #extra>
      <el-button type="primary" @click="OnAddArticle()">添加文章</el-button>
    </template>
    <!--表单区域-->
    <el-form inline class="article-form">
      <el-form-item label="文章分类：">
        <ChannelSelect v-model="params.id"></ChannelSelect>
      </el-form-item>
      <el-form-item label="发布状态：">
        <el-select style="min-width: 200px;" v-model="params.status">
          <el-option label="草稿" value="草稿" />
          <el-option label="已发布" value="已发布" />
        </el-select>
      </el-form-item>

      <el-button type="primary" style="margin-left: 10px" @click="onSearch">搜索</el-button>
      <el-button style="margin-left: 10px"
        @click="params = { page: 1, pagesize: 5, id: '', status: '' }; getArticleList()">重置</el-button>
    </el-form>
    <!-- 表格组件 -->
    <el-table :data="articleList" style="width: 100%" v-loading="loding">
      <el-table-column prop="title" label="文章标题">
        <template #default="{ row }">
          <el-link type="primary" :underline="false">{{ row.title }}</el-link>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="发布状态" />
      <el-table-column prop="createTime" label="创建时间">
        <template #default="{ row }">
          {{ formatTime(row.createTime) }}
        </template>
      </el-table-column>
      <el-table-column prop="categoryName" label="文章分类" />
      <el-table-column label="操作">
        <template #default="{ row }">
          <el-button type="primary" circle :icon="Edit" @click="onEdit(row)"></el-button>
          <el-button type="danger" circle :icon="Delete" @click="onDelete(row)"></el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 分页组件 -->
    <el-pagination v-model:current-page="params.page" v-model:page-size="params.pagesize" :page-sizes="[2, 3, 5, 10]"
      :background="true" layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="handleSizeChange"
      @current-change="handleCurrentChange" style="margin-top: 20px; justify-content: flex-end;" />

    <!-- 抽屉组件 -->
    <ArticleEdit ref="articleEditRef" @success="onSuccess"></ArticleEdit>

  </page-container>
</template>

<style scoped>
.article-form .el-form-item {
  margin-right: 20px;
  margin-bottom: 0;
}
</style>
