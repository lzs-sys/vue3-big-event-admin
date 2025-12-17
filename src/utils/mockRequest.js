import { ref } from 'vue'

// 存储用户详细信息
const getUserInfoList = () =>{
  const stored = localStorage.getItem('userInfoList')
  if(stored){
    try {
      return JSON.parse(stored)
    } catch (error) {
      console.error('解析用户信息列表失败:', error)
      return []
    }
  }
  return [{
    userId: 'user-10001',
    username: 'test',
    nickname: '无敌多么寂寞',
    avatar: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg',
    gender: '男',
    phone: '13800138000',
    email: 'test@example.com',
    role: '普通用户',
    createTime: '2024-01-01 10:00:00'
  }]
}
const userInfoList =ref(getUserInfoList())
const saveUserInfoList = ()=>{
  localStorage.setItem('userInfoList', JSON.stringify(userInfoList.value))
}

// 模拟文章列表数据（文章ID保持 art-xxx 格式）
const getArticleList = () => {
  const stored = localStorage.getItem('articleList')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (error) {
      console.error('解析文章列表失败:', error)
    }
  }
  return [
    {
      id: 'art-1001', // 文章ID：art-前缀
      title: 'Vue 3 组件化开发',
      content: 'Vue 3 是 Vue.js 的最新版本，引入了 Composition API 等新特性。...',
      categoryId: 'cate-1001', // 分类ID：改为 cate-前缀
      status: '已发布',
      createTime: '2024-01-15',
      coverImg: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg'
    },
    {
      id: 'art-1002',
      title: 'React 函数组件',
      content: 'React 是一个用于构建用户界面的 JavaScript 库，...',
      categoryId: 'cate-1002',
      status: '已发布',
      createTime: '2024-01-16',
      coverImg: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg'
    },
    {
      id: 'art-1003',
      title: 'Node.js 接口开发实战',
      content: '讲解Node.js如何搭建RESTful接口，包含参数校验、中间件使用...',
      categoryId: 'cate-1002',
      status: '草稿',
      createTime: '2024-01-18',
      coverImg: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg'
    },
    {
      id: 'art-1004',
      title: '小程序分包加载技巧',
      content: '小程序包体积优化方案，分包加载配置与实践...',
      categoryId: 'cate-1003',
      status: '已发布',
      createTime: '2024-01-20',
      coverImg: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg'
    },
    {
      id: 'art-1005',
      title: '小程序分包加载技巧',
      content: '小程序包体积优化方案，分包加载配置与实践...',
      categoryId: 'cate-1004',
      status: '已发布',
      createTime: '2024-01-20',
      coverImg: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg'
    },
    {
      id: 'art-1006',
      title: '小程序分包加载技巧',
      content: '小程序包体积优化方案，分包加载配置与实践...',
      categoryId: 'cate-1005',
      status: '已发布',
      createTime: '2024-01-20',
      coverImg: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg'
    },
    {
      id: 'art-1007',
      title: '小程序分包加载技巧',
      content: '小程序包体积优化方案，分包加载配置与实践...',
      categoryId: 'cate-1006', // 新增分类ID（原cat-1006改为cate-1006）
      status: '已发布',
      createTime: '2024-01-20',
      coverImg: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg'
    },
    {
      id: 'art-1008',
      title: '小程序分包加载技巧',
      content: '小程序包体积优化方案，分包加载配置与实践...',
      categoryId: 'cate-1007', // 新增分类ID（原cat-1007改为cate-1007）
      status: '已发布',
      createTime: '2024-01-20',
      coverImg: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg'
    }
  ]
}
const articleList = ref(getArticleList())

const saveArticleList = () => {
  localStorage.setItem('articleList', JSON.stringify(articleList.value))
}

// localStorage 模拟分类列表（分类ID改为 cate-xxx 格式）
const getCategoryList = () => {
  const stored = localStorage.getItem('categoryList')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (error) {
      console.error('解析分类列表失败:', error)
    }
  }
  return [
    { id: 'cate-1001', name: '前端开发', desc: 'Vue/React/JavaScript等前端技术', createTime: '2024-01-10 09:30:00' },
    { id: 'cate-1002', name: '后端开发', desc: 'Java/Node.js/Go等后端技术', createTime: '2024-01-12 14:15:00' },
    { id: 'cate-1003', name: '移动端开发', desc: 'iOS/Android/小程序开发', createTime: '2024-01-15 11:20:00' },
    { id: 'cate-1004', name: '人工智能', desc: 'AI/机器学习/深度学习', createTime: '2024-01-20 16:40:00' },
    { id: 'cate-1005', name: '职场经验', desc: '程序员职场成长/面试技巧', createTime: '2024-01-25 10:05:00' },
    { id: 'cate-1006', name: '大数据', desc: 'Hadoop/Spark等大数据技术', createTime: '2024-02-01 10:00:00' }, // 补充分类名称
    { id: 'cate-1007', name: '云计算', desc: 'AWS/阿里云/腾讯云等云计算技术', createTime: '2024-02-05 14:30:00' } // 补充分类名称
  ]
}

const categoryList = ref(getCategoryList());

const saveCategoryList = () => {
  localStorage.setItem('categoryList', JSON.stringify(categoryList.value))
}
// 注册用户的存储逻辑
const getRegisteredUsers = () => {
  const stored = localStorage.getItem('registeredUsers')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch (error) {
      console.error('解析注册用户列表失败:', error)
      return []
    }
  }
  return [{ username: 'test', password: '123456',userId: 'user-10001' }] // 默认注册用户
}

const registeredUsers = ref(getRegisteredUsers())

const saveRegisteredUsers = () => {
  localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers.value))
}

export const mockRequest = (params, url, method = 'POST') => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      switch (url) {

        case '/api/article/channel':
          resolve({ code: 200, message: '获取文章分类列表成功', data: categoryList.value })
          break
        // 注册接口
        case '/api/register':
          if (method !== 'POST') {
            reject({ code: 405, message: '注册接口仅支持POST请求' })
            return
          }
          const { username, password } = params
          // 校验用户名是否已存在
          const userExists = registeredUsers.value.some(user => user.username === username)
          if (userExists) {
            reject({ code: 400, message: '用户名已存在，请更换' })
            return
          }else{
            const newUserId = 'user-'+Date.now()+'-'+Math.floor(Math.random()*10000)
            const newUser = {
              username,
              password,
              userId: newUserId
            }
            registeredUsers.value.push(newUser)
            saveRegisteredUsers()
            const newUserInfo = {
              userId: newUserId,
              username,
              nickname: username,
              email: '',
              avatar: 'https://img95.699pic.com/photo/40250/6425.jpg_wh300.jpg',
              gender: '未知',
              phone:'123457891010',
              role:'普通用户',
              createTime: new Date().toISOString()
            }
            userInfoList.value.push(newUserInfo)
            saveUserInfoList()
            const token = `mock-register-token-${newUserId}-${Date.now()}`
            // 模拟注册成功返回数据
            resolve({
              code: 200,
              message: '注册成功',
              data: { userId: newUserId, token, username }
            })
          }
          break

        // 登录接口
        case '/api/login':
          if (method !== 'POST') {
            reject({ code: 405, message: '登录接口仅支持POST请求' })
            return
          }
          const { username: loginName, password: loginPwd } = params
          const targetUser = registeredUsers.value.find(
            user => user.username === loginName && user.password === loginPwd
          )
          if (targetUser) {
            // 登陆成功
            const token =targetUser.username === 'test'
              ? `mock-login-token-${targetUser.userId}-${Date.now()}`
              : `mock-register-token-${targetUser.userId}-${Date.now()}`
            resolve({
              code: 200,
              message: '登录成功',
              data: {
                token,
                username: loginName,
                userId: targetUser.userId
              }
            })
          } else {
            reject({ code: 401, message: '用户名或密码错误' })
          }
          break

        // 获取用户信息接口
        case '/api/user/info':
          if (!['GET', 'POST'].includes(method)) {
            reject({ code: 405, message: '用户信息接口仅支持GET/POST请求' })
            return
          }
          const token = method === 'GET' ? params.token : params.token;
          if (!token || (!token.startsWith('mock-login-token-') && !token.startsWith('mock-register-token-'))) {
            reject({ code: 401, message: 'token无效或已过期，请重新登录' })
            return
          }
          const tokenParts = token.split('-')
          const userIdStartIndex=3
          const userIdEndIndex=tokenParts.length-1
          const tokenUserId = tokenParts.slice(userIdStartIndex,userIdEndIndex).join('-')
          const infoUser = userInfoList.value.find(user => user.userId === tokenUserId)
          if(!infoUser){
            reject({ code: 404, message: '用户信息不存在' })
            return
          }
          resolve({
            code: 200,
            message: '获取用户信息成功',
            data: infoUser
          });
          break;

        // 更新用户信息接口
        case '/api/user/update':
          if(method !== 'PUT'){
            reject({ code: 405, message: '更新用户信息接口仅支持PUT请求' })
            return
          }
          const {userId,username:newUsername,nickname,email}=params
          // 校验必填参数
          if (!userId || !newUsername || !nickname || !email) {
            reject({ code: 400, message: 'userId、用户名、昵称、邮箱为必填项' })
            return
          }
          // 校验邮箱格式
          const emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
          if (!emailReg.test(email)) {
            reject({ code: 400, message: '请输入正确格式的邮箱' })
            return
          }
          // 校验用户名长度（可选，根据需求调整）
          if (newUsername.length < 3 || newUsername.length > 20) {
            reject({ code: 400, message: '用户名长度需在3-20个字符之间' })
            return
          }
          // 校验昵称长度（可选，根据需求调整）
          if (nickname.length < 2 || nickname.length > 10) {
            reject({ code: 400, message: '昵称长度需在2-10个字符之间' })
            return
          }
          // 查找目标用户
          const userIndex = userInfoList.value.findIndex(item => item.userId === userId)
          if (userIndex === -1) {
            reject({ code: 404, message: '用户不存在' })
            return
          }
          // 校验用户名是否已被占用（排除当前用户）
          const usernameExists = userInfoList.value.some(
            item => item.username === newUsername && item.userId !== userId
          )
          if (usernameExists) {
            reject({ code: 400, message: '用户名已被占用，请更换' })
            return
          }
          // 更新用户信息
          const updatedUser = {
            ...userInfoList.value[userIndex],
            username: newUsername,
            nickname,
            email,
            updateTime: new Date().toLocaleString() // 新增更新时间
          }
          userInfoList.value[userIndex] = updatedUser
          saveUserInfoList()
          // 同步更新 registeredUsers 中的用户名（如果需要）
          const registeredIndex = registeredUsers.value.findIndex(
            item => item.userId === userId
          )
          if (registeredIndex !== -1) {
            registeredUsers.value[registeredIndex].username = newUsername
            saveRegisteredUsers()
          }
          resolve({
            code: 200,
            message: '用户信息更新成功',
            data: updatedUser
          })
          break

        // 更新用户密码接口
        case '/api/user/password':
          if (method !== 'PATCH') {
            reject({ code: 405, message: '更新密码接口仅支持PATCH请求' })
            return
          }
          const { old_pwd, new_pwd, re_pwd, userId:pwdUserId } = params

          // 1. 校验必填参数
          if (!pwdUserId || !old_pwd || !new_pwd || !re_pwd) {
            reject({ code: 400, message: 'userId、原密码、新密码、确认密码为必填项' })
            return
          }

          // 2. 查找目标用户（同时校验用户存在性）
          const pwdUserIndex = userInfoList.value.findIndex(item => item.userId === pwdUserId)
          const pwdRegisteredIndex = registeredUsers.value.findIndex(item => item.userId === pwdUserId)
          if (pwdUserIndex === -1 || pwdRegisteredIndex === -1) {
            reject({ code: 404, message: '用户不存在' })
            return
          }
          const targetRegisteredUser = registeredUsers.value[pwdRegisteredIndex]

          // 3. 校验原密码是否正确
          if (targetRegisteredUser.password !== old_pwd) {
            reject({ code: 400, message: '原密码输入错误' })
            return
          }

          // 4. 校验新密码格式（6-15位）
          if (new_pwd.length < 6 || new_pwd.length > 15) {
            reject({ code: 400, message: '新密码长度需在6-15位之间' })
            return
          }

          // 5. 校验新密码与原密码不能相同
          if (new_pwd === old_pwd) {
            reject({ code: 400, message: '新密码不能与原密码一致' })
            return
          }

          // 6. 校验确认密码与新密码一致
          if (new_pwd !== re_pwd) {
            reject({ code: 400, message: '确认密码与新密码不一致' })
            return
          }

          // 7. 执行密码更新（同步更新 registeredUsers 中的密码）
          registeredUsers.value[pwdRegisteredIndex] = {
            ...targetRegisteredUser,
            password: new_pwd
          }
          saveRegisteredUsers()

          // 8. 同步更新 userInfoList 中的更新时间
          const updatedUserWithPwd = {
            ...userInfoList.value[pwdUserIndex],
            updateTime: new Date().toLocaleString()
          }
          userInfoList.value[pwdUserIndex] = updatedUserWithPwd
          saveUserInfoList()

          // 9. 返回成功结果
          resolve({
            code: 200,
            message: '密码更新成功',
            data: {
              userId: pwdUserId,
              updateTime: updatedUserWithPwd.updateTime
            }
          })
          break

        // 更新用户头像接口
        case '/api/user/avatar':
          if (method !== 'PATCH') {
            reject({ code: 405, message: '更新头像接口仅支持PATCH请求' })
            return
          }
          const { userId: avatarUserId, avatar: base64Avatar } = params

          // 校验必填参数
          if (!avatarUserId || !base64Avatar) {
            reject({ code: 400, message: 'userId和头像base64为必填项' })
            return
          }

          // 校验base64格式（简单校验，判断是否包含base64标识）
          const base64Reg = /^data:image\/(jpeg|png|gif|jpg);base64,/
          if (!base64Reg.test(base64Avatar)) {
            reject({ code: 400, message: '请传入正确的图片base64格式（支持jpeg/png/gif/jpg）' })
            return
          }

          // 查找目标用户
          const avatarUserIndex = userInfoList.value.findIndex(item => item.userId === avatarUserId)
          if (avatarUserIndex === -1) {
            reject({ code: 404, message: '用户不存在' })
            return
          }

          // 限制base64大小（可选，这里限制10MB，根据需求调整）
          const base64Size = (base64Avatar.length * 3) / 4 - 2 // base64实际大小计算
          if (base64Size > 10 * 1024 * 1024) {
            reject({ code: 400, message: '头像大小不能超过10MB' })
            return
          }

          // 更新用户头像
          const updatedUserWithAvatar = {
            ...userInfoList.value[avatarUserIndex],
            avatar: base64Avatar,
            updateTime: new Date().toLocaleString() // 同步更新时间
          }
          userInfoList.value[avatarUserIndex] = updatedUserWithAvatar
          saveUserInfoList()

          resolve({
            code: 200,
            message: '头像更新成功',
            data: {
              userId: avatarUserId,
              avatar: base64Avatar,
              updateTime: updatedUserWithAvatar.updateTime
            }
          })
          break

        // 文章分类列表
        case '/api/article/channel/list':
          if (!['GET', 'POST'].includes(method)) {
            reject({ code: 405, message: '分类列表接口仅支持GET/POST请求' })
            return
          }
          resolve({
            code: 200,
            message: '查询分类列表成功',
            data: {
              list: categoryList.value,
              total: categoryList.value.length
            }
          });
          break

        // 添加文章分类
        case '/api/article/channel/add':
          if (method !== 'POST') {
            reject({ code: 405, message: '添加分类接口仅支持POST请求' }) // 修正提示文字
            return;
          }
          const { name, desc } = params;
          if (!name || !desc) {
            reject({ code: 400, message: '分类名称、描述为必填项' })
            return;
          }
          if (name.length < 3 || name.length > 10) {
            reject({ code: 400, message: '分类名称长度需在3-10个字符之间' })
            return;
          }
          if (desc.length < 5 || desc.length > 30) {
            reject({ code: 400, message: '分类描述长度需在5-30个字符之间' })
            return;
          }
          // 新增分类ID：cate-前缀 + 随机字符串（避免与文章ID冲突）
          const newCategory = {
            id: 'cate-' + Math.random().toString(36).substr(2, 12),
            name,
            desc,
            createTime: new Date().toLocaleString(),
            status: '已发布'
          }
          categoryList.value.push(newCategory)
          saveCategoryList()
          resolve({
            code: 200,
            message: '分类添加成功',
            data: newCategory
          })
          break

        // 更新文章分类
        case '/api/article/channel/update':
          if (method !== 'PUT') {
            reject({ code: 405, message: '更新分类接口仅支持PUT请求' }); // 修正提示文字
            return;
          }
          const { id: updateCategoryId, name: updateName, desc: updateDesc } = params
          if (!updateCategoryId || !updateName || !updateDesc) {
            reject({ code: 400, message: '分类ID、名称、描述为必填项' })
            return
          }
          const updateIndex = categoryList.value.findIndex(item => item.id === updateCategoryId)
          if (updateIndex === -1) {
            reject({ code: 404, message: '分类不存在' })
            return
          }
          categoryList.value[updateIndex] = {
            ...categoryList.value[updateIndex],
            name: updateName,
            desc: updateDesc,
            updateTime: new Date().toLocaleString()
          }
          saveCategoryList()
          resolve({
            code: 200,
            message: '分类更新成功', // 修正提示文字
            data: categoryList.value[updateIndex]
          });
          break;

        // 删除文章分类
        case '/api/article/channel/delete':
          if (method !== 'DELETE') {
            reject({ code: 405, message: '删除分类接口仅支持DELETE请求' })
            return
          }
          const { id: deleteCategoryId } = params
          if (!deleteCategoryId) {
            reject({ code: 400, message: '分类ID为必填项' })
            return
          }
          const deleteIndex = categoryList.value.findIndex(item => item.id === deleteCategoryId)
          if (deleteIndex === -1) {
            reject({ code: 404, message: '分类不存在' })
            return
          }
          categoryList.value.splice(deleteIndex, 1)
          saveCategoryList()
          resolve({
            code: 200,
            message: '分类删除成功',
            data: null
          })
          break

        // 获取文章列表接口
        case '/api/article/list':
          if (!['GET', 'POST'].includes(method)) {
            reject({ code: 405, message: '文章列表接口仅支持GET/POST请求' })
            return
          }
          const {
            page = 1,
            pagesize = 10,
            id: categoryId, // 筛选条件：分类ID（cate-xxx）
            status = ''
          } = params

          let filteredArticles = [...articleList.value]
          if (categoryId) {
            filteredArticles = filteredArticles.filter(item => item.categoryId === categoryId)
          }
          if (status) {
            filteredArticles = filteredArticles.filter(item => item.status === status)
          }

          const total = filteredArticles.length
          const startIndex = (page - 1) * pagesize
          const currentPageArticles = filteredArticles.slice(startIndex, startIndex + pagesize)

          const resultArticles = currentPageArticles.map(article => {
            const category = categoryList.value.find(cat => cat.id === article.categoryId)
            return {
              ...article,
              categoryName: category ? category.name : '未知分类'
            }
          })

          resolve({
            code: 200,
            message: '获取文章列表成功',
            data: {
              list: resultArticles,
              total,
              page: Number(page),
              pagesize: Number(pagesize),
              totalPage: Math.ceil(total / pagesize)
            }
          })
          break

        // 添加文章接口
        case '/api/article/add':
          if (method !== 'POST') {
            reject({ code: 405, message: '添加文章接口仅支持POST请求' })
            return
          }
          const { title, content, categoryId: articleCategoryId, coverImg, status: articleStatus } = params

          if (!title || !content || !articleCategoryId || !coverImg) {
            reject({ code: 400, message: '标题、内容、文章分类、封面图片为必填项' })
            return
          }
          // 新增文章ID：art-前缀 + 随机字符串（与分类ID区分）
          const newArticle = {
            id: 'art-' + Math.random().toString(36).substr(2, 12),
            title,
            content,
            categoryId: articleCategoryId, // 关联分类ID（cate-xxx）
            status: articleStatus,
            coverImg: coverImg || '',
            createTime: new Date().toLocaleDateString()
          }
          articleList.value.push(newArticle)
          saveArticleList()

          const category = categoryList.value.find(cat => cat.id === articleCategoryId)
          resolve({
            code: 200,
            message: '文章添加成功',
            data: {
              ...newArticle,
              categoryName: category ? category.name : '未知分类'
            }
          })
          break

        // 获取文章详情接口
        case '/api/article/get':
          if (!['GET', 'POST'].includes(method)) {
            reject({ code: 405, message: '获取文章接口仅支持GET/POST请求' })
            return
          }
          const articleId = method === 'GET' ? params.id : params.id
          if (!articleId) {
            reject({ code: 400, message: '文章ID为必填项' })
            return
          }
          const targetArticle = articleList.value.find(item => item.id === articleId)
          if (!targetArticle) {
            reject({ code: 404, message: '该文章不存在或已被删除' })
            return
          }
          const articleCategory = categoryList.value.find(cat => cat.id === targetArticle.categoryId)
          resolve({
            code: 200,
            message: '获取文章成功',
            data: {
              ...targetArticle,
              categoryName: articleCategory ? articleCategory.name : '未知分类'
            }
          })
          break

        //更新文章接口（文章ID：art-xxx，分类ID：cate-xxx）
        case '/api/article/update':
          if (method !== 'PUT') {
            reject({ code: 405, message: '更新文章接口仅支持POST请求' })
            return
          }
          const { id: updateArticleId, title: updateTitle, content: updateContent, categoryId: updateArticleCateId, coverImg: updateCoverImg, status: updateStatus } = params
          const validStatuses = ['已发布', '草稿']
          // 校验必填项（文章ID：art-xxx，分类ID：cate-xxx）
          if (!updateArticleId || !updateTitle || !updateContent || !updateArticleCateId || !updateCoverImg) {
            reject({ code: 400, message: '文章ID、标题、内容、分类、封面为必填项' })
            return
          }
          if (!validStatuses.includes(updateStatus)) {
            reject({ code: 400, message: '文章状态不合法' })
            return
          }
          const articleIndex = articleList.value.findIndex(item => item.id === updateArticleId)
          if (articleIndex === -1) {
            reject({ code: 404, message: '文章不存在' })
            return
          }
          const updatedArticle = {
            ...articleList.value[articleIndex],
            title: updateTitle,
            content: updateContent,
            categoryId: updateArticleCateId,
            coverImg: updateCoverImg,
            status: updateStatus,
            updateTime: new Date().toLocaleDateString()
          }
          articleList.value[articleIndex] = updatedArticle
          saveArticleList()
          const updateCate = categoryList.value.find(cat => cat.id === updateArticleCateId)
          resolve({
            code: 200,
            message: '文章更新成功',
            data: {
              ...updatedArticle,
              categoryName: updateCate ? updateCate.name : '未知分类'
            }
          })
          break

        default:
          reject({ code: 404, message: `接口${url}不存在` })
          return
      }
    }, 10)
  })
}

saveArticleList()
