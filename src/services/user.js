// user.js
import api from './basic.js';

/**
 * 获取用户信息
 * @returns {Promise<{success: boolean, data?: any, error?: string}>}
 */
export async function getUserInfo() {
  // 使用导出的 API 实例（token 会通过请求拦截器自动添加）
  
  try {
    console.log('🔄 获取用户信息...');
    
    const result = await api.get('/user');
    console.log(result);
    if (result.success) {
      console.log('✅ 获取用户信息成功');
      return {
        success: true,
        data: result.data
      };
    } else {
      console.log('❌ 获取用户信息失败:', result.error);
      return {
        success: false,
        error: result.error || '获取用户信息失败'
      };
    }
  } catch (error) {
    console.error('❌ 请求异常:', error.message);
    return {
      success: false,
      error: error.message
    };
  }
}

export default getUserInfo;




