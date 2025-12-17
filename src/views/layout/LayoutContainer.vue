<script setup>
import {
  Management,
  Promotion,
  UserFilled,
  User,
  Crop,
  EditPen,
  SwitchButton,
  CaretBottom
} from '@element-plus/icons-vue'
import avatar from '@/assets/default.png'
import { useUserStore } from '@/stores/user'
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const userStore = useUserStore()
onMounted(async () => {
  setTimeout(async () => {
    if (userStore.token && !userStore.userInfo) {
      await userStore.getUserInfo({ token: userStore.token })
    }
  }, 100)
})

// 处理下拉菜单命令
const handleCommand = async (command) => {
  if (command === 'logout') {
    try {
      // 修正：去掉 confirm 后面多余的大括号，用 try/catch 捕获取消操作
      await ElMessageBox.confirm(
        '确认退出吗？',
        '提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }
      )
      // 确认后执行注销逻辑（这里不需要额外大括号）
      userStore.removeToken()
      userStore.clearUser()
      router.push('/login')
    } catch (error) {
      // 捕获用户取消操作（可选：添加取消提示）
      console.log('用户取消退出', error)
    }
  } else {
    router.push(`/user/${command}`)
  }
}
</script>

<template>
  <el-container class="layout-container">
    <el-aside width="200px">
      <div class="el-aside__logo"></div>
      <el-menu active-text-color="#ffd04b" background-color="#232323" text-color="#fff" :default-active="$route.path"
        router>
        <el-menu-item index="/article/channel">
          <el-icon>
            <Management />
          </el-icon>
          <span>文章分类</span>
        </el-menu-item>
        <el-menu-item index="/article/manage">
          <el-icon>
            <Promotion />
          </el-icon>
          <span>文章管理</span>
        </el-menu-item>

        <el-sub-menu index="/user">
          <template #title>
            <el-icon>
              <UserFilled />
            </el-icon>
            <span>个人中心</span>
          </template>
          <el-menu-item index="/user/profile">
            <el-icon>
              <User />
            </el-icon>
            <span>基本资料</span>
          </el-menu-item>
          <el-menu-item index="/user/avatar">
            <el-icon>
              <Crop />
            </el-icon>
            <span>更换头像</span>
          </el-menu-item>
          <el-menu-item index="/user/password">
            <el-icon>
              <EditPen />
            </el-icon>
            <span>重置密码</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header>
        <div>
          锐启四象限：<strong>{{ userStore.userInfo.nickname || userStore.userInfo.username }}</strong>
        </div>
        <!-- 替换 el-header 中的下拉菜单部分 -->
        <el-dropdown placement="bottom-end" @command="handleCommand">
          <!-- 用 el-button 作为触发元素（自带点击触发逻辑，样式可自定义） -->
          <el-button type="text" class="user-dropdown-trigger">
            <el-avatar :src="userStore.userInfo.avatar || avatar" />
            <span class="user-name">
              {{ userStore.userInfo.nickname || userStore.userInfo.username || '未登录' }}
            </span>
            <el-icon class="caret-icon">
              <CaretBottom />
            </el-icon>
          </el-button>
          <!-- 下拉菜单内容不变 -->
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile" :icon="User">基本资料</el-dropdown-item>
              <el-dropdown-item command="avatar" :icon="Crop">更换头像</el-dropdown-item>
              <el-dropdown-item command="password" :icon="EditPen">重置密码</el-dropdown-item>
              <el-dropdown-item command="logout" :icon="SwitchButton">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-header>
      <el-main>
        <!-- 静态占位内容，替代 router-view -->
        <div class="main-placeholder">
          <router-view />
        </div>
      </el-main>
      <el-footer>大事件 ©2025 Created by 锐启四象限</el-footer>
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
.user-dropdown-trigger {
  display: flex;
  align-items: center;
  color: #333;
  padding: 0 10px;
  height: 40px;

  .user-name {
    margin: 0 8px;
    white-space: nowrap; // 防止用户名换行
  }

  .caret-icon {
    color: #999;
    margin-left: 4px;
  }

  // 去掉点击时的边框聚焦样式
  &:focus-visible {
    outline: none;
  }
}

.layout-container {
  height: 100vh;

  .el-aside {
    background-color: #232323;

    &__logo {
      height: 120px;
      background: url('@/assets/logo.png') no-repeat center / 120px auto;
    }

    .el-menu {
      border-right: none;
    }
  }

  .el-header {
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: space-between;

    .el-dropdown__box {
      display: flex;
      align-items: center;

      .el-icon {
        color: #999;
        margin-left: 10px;
      }

      &:active,
      &:focus {
        outline: none;
      }
    }
  }

  .el-main {
    background-color: #f5f5f5;
    padding: 20px;

    .main-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #666;
      font-size: 16px;
    }
  }

  .el-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    color: #666;
  }
}
</style>
