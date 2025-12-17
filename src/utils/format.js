import {dayjs} from 'element-plus'

export const formatTime = (time, format = 'YYYY年MM月DD日') => {
  return dayjs(time).format(format)
}
