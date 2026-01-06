// login.ts
import api from './basic';
import { Storage } from '../utils/storage';
import { useUserStore } from '../stores/useUserStore';

interface LoginResponse {
  success: boolean;
  token?: string;
  userInfo?: any;
  error?: string;
}

interface ApiUserData {
  id: number;
  username: string;
  email: string;
  avatar: string;
}

// 登录函数
export async function login(username: string, password: string): Promise<LoginResponse> {
  // 使用导出的 API 实例（登录时不需要 token）
  
  try {
    console.log(`🔄 尝试登录: ${username}`);
    
    const result = await api.post('/auth/token', {
      username,
      password
    });
    
    if (result.success) {
      
      // 提取token（根据实际返回字段调整）
      const token = (result.data as any)?.data?.token;
      
      
      if (token) {
        console.log(`🎫 Token: ${token.substring}...`);
        
        // 1. 保存 token 到 storage
        const saveSuccess = await Storage.setToken(token);
        
        if (saveSuccess) {
          console.log('✅ Token 已保存到storage');
        } else {
          console.log('⚠️  Token 保存失败');
        }
        
        // 2. 设置 token 到 api 实例
        api.setToken(token);
        console.log('✅ Token 已设置到 api 实例');
        
        // 获取返回的用户信息
        const userData = (result.data as any)?.data?.user as ApiUserData | undefined;
        
        if (userData) {
          // 将用户信息转换为 store 需要的格式（id 从 number 转为 string）
          const user = {
            id: String(userData.id),
            username: userData.username,
            email: userData.email,
            avatar: userData.avatar,
          };
          
          // 3. 存储到 zustand store
          useUserStore.getState().setUser(user);
          console.log('✅ 用户信息已保存到 store');
        }
        
        return {
          success: true,
          token,
          userInfo: userData || { username }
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
  } catch (error: any) {
    console.log('❌ 请求异常:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

export default login;

