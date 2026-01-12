// utils/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

// 存储工具类
class Storage {
  // ==================== 通用方法 ====================
  
  /**
   * 存储数据
   * @param key 存储键名
   * @param value 存储值（会自动 JSON.stringify）
   * @returns 是否存储成功
   */
  async set<T>(key: string, value: T): Promise<boolean> {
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
  async get<T>(key: string): Promise<T | null> {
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
  async remove(key: string): Promise<boolean> {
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
  async clear(): Promise<boolean> {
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
  async getAllKeys(): Promise<string[]> {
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
  async has(key: string): Promise<boolean> {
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
  async setToken(token: string): Promise<boolean> {
    return this.set('user_token', token);
  }

  /**
   * 获取用户 token
   * @returns 用户 token，不存在时返回 null
   */
  async getToken(): Promise<string | null> {
    return this.get<string>('user_token');
  }

  /**
   * 删除用户 token
   * @returns 是否删除成功
   */
  async removeToken(): Promise<boolean> {
    return this.remove('user_token');
  }

  /**
   * 存储事件列表
   * @param events 事件列表数据
   * @returns 是否存储成功
   */
  async setEventList(events: any[]): Promise<boolean> {
    return this.set('event_list_all', events);
  }

  /**
   * 获取事件列表
   * @returns 事件列表数据，不存在时返回 null
   */
  async getEventList(): Promise<any[] | null> {
    return this.get<any[]>('event_list_all');
  }

  /**
   * 删除事件列表
   * @returns 是否删除成功
   */
  async removeEventList(): Promise<boolean> {
    return this.remove('event_list_all');
  }

}

// 导出实例（单例模式）
const storage = new Storage();
export default storage;

// 也导出类，方便需要创建新实例的情况
export { Storage };