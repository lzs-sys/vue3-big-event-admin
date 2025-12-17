<script setup>
import zhCN from 'element-plus/es/locale/lang/zh-cn'

</script>

<template>

  <div>
    <el-config-provider :locale="zhCN">
      <router-view></router-view>
    </el-config-provider>
  </div>
</template>

<style scoped></style>
