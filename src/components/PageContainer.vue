<script setup>
defineProps({
  title: {
    required: true,
    type: String
  }
})
</script>

<template>
  <el-card class="page-container">
    <!-- 头部：固定在卡片顶部 -->
    <template #header>
      <div class="header sticky-header">
        <span>{{ title }}</span>
        <div class="extra">
          <slot name="extra"></slot>
        </div>
      </div>
    </template>
    <!-- 内容区：撑满剩余空间并可滚动 -->
    <div class="content-container">
      <slot></slot>
    </div>
  </el-card>
</template>

<style lang="scss" scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 移除body的flex样式（避免和整体布局冲突） */
body {
  background-color: #f5f7fa;
  min-height: 100vh;
}

/* 卡片容器：适配侧边栏布局，占满主内容区高度 */
.page-container {
  width: 100%;
  /* 占满主内容区宽度 */
  height: 100%;
  /* 占满主内容区高度 */
  border: none !important;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  background-color: #fff;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
}

/* 清除el-card默认头部样式 */
:deep(.el-card__header) {
  padding: 0 !important;
  margin: 0 !important;
  height: 60px;
  /* 固定头部高度 */
  border-bottom: 1px solid #f0f2f5;
  background-color: #fff;
}

/* 头部：强制固定在卡片顶部 */
.sticky-header {
  width: 100%;
  height: 100%;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  left: 0;
  z-index: 10;
  background-color: #fff;
}

.header span {
  font-size: 19px;
  font-weight: 600;
  color: #2d3748;
}

/* 内容区：撑满卡片剩余空间 */
.content-container {
  flex: 1;
  /* 占满头部下方所有空间 */
  overflow-y: auto;
  /* 内容超出时滚动 */
  padding: 24px;
}

/* 内容项样式 */
.content-item {
  padding: 18px 0;
  border-bottom: 1px solid #f0f2f5;
  font-size: 15px;
  color: #4a5568;
}

/* 按钮样式 */
:deep(.el-button--primary) {
  border-radius: 6px;
  padding: 6px 16px;
  background-color: #4299e1;
}

// 响应式适配
@media (max-width: 768px) {
  :deep(.el-card__header) {
    height: 50px;
  }

  .sticky-header {
    padding: 0 18px;
  }

  .content-container {
    padding: 18px;
  }
}
</style>
