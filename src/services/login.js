
// event-list.js
import ApiClient from './basic.js'; 


// 登录函数
export async function login(username, password) {
    const api = new ApiClient(); // 不需要token
    
    try {
      console.log(`🔄 尝试登录: ${username}`);
      
      const result = await api.post('/auth/token', {
        username,
        password
      });
      
      if (result.success) {
        console.log('✅ 登录成功');
        console.log('返回数据:', result.data);
        
        // 提取token（根据实际返回字段调整）
        const token = result.data.data.token;
        
        if (token) {
          console.log(`🎫 Token: ${token.substring(0, 30)}...`);
          return {
            success: true,
            token,
            userInfo: result.data.user || { username }
          };
        } else {
          console.log('⚠️  登录成功但没有返回token');
          return {
            success: false,
            error: 'No token in response'
          };
        }
      } else {
        console.log('❌ 登录失败:', result.error);
        return {
          success: false,
          error: result.error
        };
      }
    } catch (error) {
      console.log('❌ 请求异常:', error.message);
      return {
        success: false,
        error: error.message
      };
    }
  }
  

//测试代码

login('user_1', '123456').then(data => {
  console.log('登录数据:', data);
});
  
export default login;