// event-list.js
import ApiClient from './basic.js'; 
import { Storage } from '../utils/storage';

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
        
        // 提取token（根据实际返回字段调整）
        const token = result.data.data.token;
        
        if (token) {
          console.log(`🎫 Token: ${token.substring(0, 30)}...`);
          
          // 保存用户名和token到storage
          const userInfo = result.data.user || { username };
          const saveSuccess = await Storage.setAuthData(token, userInfo);
          
          if (saveSuccess) {
            console.log('✅ 登录信息已保存到storage');
          } else {
            console.log('⚠️  登录信息保存失败');
          }
          
          return {
            success: true,
            token,
            userInfo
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
  
export default login;