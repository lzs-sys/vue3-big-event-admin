<script setup>
import { ref } from 'vue'
import { getArticleChannelListApi } from '@/api/article'
import { onMounted } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  }
})
const emit = defineEmits(['update:modelValue'])


const channelList = ref([])

const getChannelList = async () => {
  const res = await getArticleChannelListApi()
  if (res.code === 200) {
    channelList.value = res.data.list
    console.log(channelList.value)
  }
}

onMounted(() => {
  getChannelList()
})
</script>


<template>
  <el-select style="min-width: 200px" :modelValue="props.modelValue"
    @update:modelValue="emit('update:modelValue', $event)">
    <el-option v-for="item in channelList" :key="item.id" :label="item.name" :value="item.id" />
  </el-select>
</template>
