import { createPinia } from 'pinia'

import persist from 'pinia-plugin-persistedstate'
const pinia = createPinia()
pinia.use(persist)


export default pinia

// import { userStore } from './user.js'
// export { userStore }

export * from './user.js'
