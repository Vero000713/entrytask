/**
 * 清除 AsyncStorage 中的 token
 * 使用方法：
 * 1. 在 React Native Debugger 的 Console 中执行：
 *    require('./clearToken.js')
 * 
 * 2. 或者在终端运行（需要先安装依赖）：
 *    node clearToken.js
 */

const AsyncStorage = require('@react-native-async-storage/async-storage').default;

async function clearToken() {
  try {
    await AsyncStorage.removeItem('user_token');
    console.log('✅ Token 已清除');
    
    // 验证是否清除成功
    const token = await AsyncStorage.getItem('user_token');
    if (token === null) {
      console.log('✅ 验证：Token 已成功清除');
    } else {
      console.log('⚠️ 警告：Token 仍然存在');
    }
  } catch (error) {
    console.error('❌ 清除 Token 失败:', error);
  }
}

// 如果在 React Native 环境中，直接执行
if (typeof global !== 'undefined') {
  clearToken();
}

module.exports = clearToken;

