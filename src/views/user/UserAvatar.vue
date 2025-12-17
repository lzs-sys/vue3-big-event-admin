<script setup>
import PageContainer from '@/components/PageContainer.vue'
import { ref } from 'vue'
import { Plus, Upload } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/index.js'
import { updateUserAvatarApi } from '@/api/user.js'
// 基于store，初始化头像url
const userStore = useUserStore()
const imgUrl = ref(userStore.userInfo.avatar)
const uploadRef = ref(null)
const handleAvatarChange = (file) => {
  // 处理上传成功后的头像url
  const reader = new FileReader()
  reader.readAsDataURL(file.raw)
  reader.onload = () => {
    imgUrl.value = reader.result
  }
}

// 上传头像方法
const uploadAvatar = async () => {
  const userId = userStore.userInfo.userId
  // 发送请求更新头像
  await updateUserAvatarApi({
    userId, avatar: imgUrl.value
  })
  // 更新store中的头像url
  userStore.userInfo.avatar = imgUrl.value
  // 提示用户头像更新成功
  ElMessage.success('头像更新成功')
}
</script>

<template>
  <PageContainer title="更换头像">
    <!-- 统一容器包裹，方便整体控制 -->
    <div class="avatar-wrap">
      <!-- 头像上传区 -->
      <el-upload class="avatar-uploader" :auto-upload="false" :show-file-list="false" ref="uploadRef"
        @change="handleAvatarChange">
        <img v-if="imgUrl" :src="imgUrl" class="avatar" />
        <el-icon v-else class="avatar-icon">
          <Plus />
        </el-icon>
      </el-upload>
      <!-- 按钮区 -->
      <div class="btn-group">
        <el-button @click="uploadRef.$el.querySelector('input').click()" type="primary" :icon="Plus"
          size="default">选择图片</el-button>
        <el-button @click="uploadAvatar" type="success" :icon="Upload" size="default">上传头像</el-button>
      </div>
    </div>
  </PageContainer>
</template>

<style lang="scss" scoped>
.avatar-wrap {
  // 整体居中 + 控制内边距
  padding: 30px 0;
  text-align: center;

  // 头像上传区
  .avatar-uploader {
    // 让头像/图标居中显示
    display: inline-block;
    margin-bottom: 20px; // 与按钮区拉开合适距离

    // 已上传头像
    .avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px dashed #dcdfe6;
      cursor: pointer;
    }

    // 未上传时的加号图标
    .avatar-icon {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: #f5f7fa;
      border: 2px dashed #dcdfe6;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 20px;
      color: #8c939d;
      cursor: pointer;

      &:hover {
        border-color: #409eff;
        color: #409eff;
      }
    }
  }

  // 按钮区
  .btn-group {
    // 按钮横向排列 + 间距
    display: flex;
    justify-content: center;
    gap: 10px;

    .el-button {
      // 按钮尺寸统一，贴合参考图风格
      padding: 0 20px;
      height: 36px;
      font-size: 14px;
    }
  }
}

// 小屏幕适配（保持紧凑）
@media (max-width: 480px) {
  .avatar-wrap {
    .avatar-uploader {

      .avatar,
      .avatar-icon {
        width: 100px;
        height: 100px;
        font-size: 18px;
      }
    }

    .btn-group {
      // 手机端按钮依然横向（参考图是横向），缩小间距
      gap: 8px;

      .el-button {
        padding: 0 16px;
        font-size: 13px;
      }
    }
  }
}
</style>
