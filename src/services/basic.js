
const BASE_URL = 'https://jenkins-app.npt.seabank.io/bank/entrytask/api/v1';

class ApiClient {
  constructor(token = '') {
    this.token = token;
    this.baseUrl = BASE_URL;
  }

  // 设置 token
  setToken(token) {
    this.token = token;
    return this; // 支持链式调用
  }

  // 通用请求方法
  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    
    // 请求拦截器：自动从 storage 获取 token
    let requestToken = this.token;
    if (!requestToken) {
      // 动态导入 Storage 避免循环依赖
      const { Storage } = await import('../utils/storage');
      requestToken = await Storage.getToken();
    }
    
    const defaultOptions = {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    // 添加 token
    if (requestToken) {
      defaultOptions.headers['X-BLACKCAT-TOKEN'] = requestToken;
    }

    const fetchOptions = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers
      }
    };

    // 处理 body
    if (fetchOptions.body && typeof fetchOptions.body === 'object') {
      fetchOptions.body = JSON.stringify(fetchOptions.body);
    }

    try {
      console.log(`📡 请求: ${fetchOptions.method} ${url}`);
      const response = await fetch(url, fetchOptions);
      
      const data = await response.json().catch(() => ({}));
      
      if (!response.ok) {
        return {
          success: false,
          status: response.status,
          error: data.error || data.message || '请求失败',
          data
        };
      }

      return {
        success: true,
        status: response.status,
        data
      };

    } catch (error) {
      console.error('❌ 请求异常:', error.message);
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // GET 请求
  async get(endpoint, params = {}) {
    let url = endpoint;
    
    // 处理查询参数
    if (Object.keys(params).length > 0) {
      const searchParams = new URLSearchParams(params);
      url += `?${searchParams.toString()}`;
    }
    
    return this.request(url, { method: 'GET' });
  }

  // POST 请求
  async post(endpoint, body = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body
    });
  }

  // PUT 请求
  async put(endpoint, body = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body
    });
  }

  // DELETE 请求
  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}
export default ApiClient;