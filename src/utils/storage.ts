// utils/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

// 存储键名常量
export const STORAGE_KEYS = {
  USER_TOKEN: 'user_token',
  // 添加更多键名...
} as const;

// 存储工具类
export class Storage {
  // ==================== 通用方法 ====================
  
  /**
   * 存储数据
   * @param key 存储键名
   * @param value 存储值（会自动 JSON.stringify）
   * @returns 是否存储成功
   */
  static async set<T>(key: string, value: T): Promise<boolean> {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Storage.set error (${key}):`, error);
      return false;
    }
  }

  /**
   * 读取数据
   * @param key 存储键名
   * @returns 存储的值（会自动 JSON.parse），不存在时返回 null
   */
  static async get<T>(key: string): Promise<T | null> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value != null ? (JSON.parse(value) as T) : null;
    } catch (error) {
      console.error(`Storage.get error (${key}):`, error);
      return null;
    }
  }

  /**
   * 删除数据
   * @param key 存储键名
   * @returns 是否删除成功
   */
  static async remove(key: string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Storage.remove error (${key}):`, error);
      return false;
    }
  }

  /**
   * 清空所有存储
   * @returns 是否清空成功
   */
  static async clear(): Promise<boolean> {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (error) {
      console.error('Storage.clear error:', error);
      return false;
    }
  }

  /**
   * 获取所有键名
   * @returns 所有存储键名数组
   */
  static async getAllKeys(): Promise<string[]> {
    try {
      return await AsyncStorage.getAllKeys() as string[];
    } catch (error) {
      console.error('Storage.getAllKeys error:', error);
      return [];
    }
  }

  /**
   * 检查键是否存在
   * @param key 存储键名
   * @returns 是否存在
   */
  static async has(key: string): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(key);
      return value !== null;
    } catch (error) {
      console.error(`Storage.has error (${key}):`, error);
      return false;
    }
  }

  // ==================== 特定功能方法 ====================

  /**
   * 存储用户 token
   * @param token 用户 token
   * @returns 是否存储成功
   */
  static async setToken(token: string): Promise<boolean> {
    return this.set(STORAGE_KEYS.USER_TOKEN, token);
  }

  /**
   * 获取用户 token
   * @returns 用户 token，不存在时返回 null
   */
  static async getToken(): Promise<string | null> {
    return this.get<string>(STORAGE_KEYS.USER_TOKEN);
  }

  /**
   * 删除用户 token
   * @returns 是否删除成功
   */
  static async removeToken(): Promise<boolean> {
    return this.remove(STORAGE_KEYS.USER_TOKEN);
  }


  // ==================== 组合方法 ====================

  /**
   * 清空所有认证数据（退出登录）
   * @returns 是否删除成功
   */
  static async clearAuthData(): Promise<boolean> {
    return this.removeToken();
  }

  /**
   * 检查用户是否已登录
   * @returns 是否已登录
   */
  static async isLoggedIn(): Promise<boolean> {
    const token = await this.getToken();
    return token !== null && token.length > 0;
  }

}

// 默认导出实例（如果需要单例模式）
export const storage = {
  // 通用方法
  set: Storage.set,
  get: Storage.get,
  remove: Storage.remove,
  clear: Storage.clear,
  getAllKeys: Storage.getAllKeys,
  has: Storage.has,
  
  // 特定方法
  setToken: Storage.setToken,
  getToken: Storage.getToken,
  removeToken: Storage.removeToken,
  
  // 组合方法
  clearAuthData: Storage.clearAuthData,
  isLoggedIn: Storage.isLoggedIn,
};

// 或者导出命名空间
export default Storage;