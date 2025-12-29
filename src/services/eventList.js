// event-list.js
import ApiClient from './basic.js'; // 或者路径 './path/to/basic.js'


async function fetchEvents() {
  const token = '54124fd193858e46df9a308deb343d9b'; // 你的 token
  
  // 创建实例
  const api = new ApiClient(token);
  
  // 调用 GET 方法
  const result = await api.get('/channels');
  
  if (result.success) {
    console.log('✅ 获取成功:', result.data);
    return result.data;
  } else {
    console.log('❌ 获取失败:', result.error);
    return null;
  }
}



// 测试代码
fetchEvents().then(data => {
  if (data) {
    console.log('事件数据:', data);
  }
});


export default fetchEvents;