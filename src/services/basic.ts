const BASE_URL = 'https://jenkins-app.npt.seabank.io/bank/entrytask/api/v1';
const MY_PC_IP = '10.12.192.36'; 
interface ApiResponse<T = any> {
  success: boolean;
  status?: number;
  error?: string;
  data?: T;

}

interface RequestOptions {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
}

class ApiClient {
  private token: string;
  private baseUrl: string;

  constructor(token: string = '') {
    this.token = token;
    this.baseUrl = BASE_URL;
  }

  // 设置 token
  setToken(token: string): this {
    this.token = token;
    return this; // 支持链式调用
  }

  // 通用请求方法
  async request(endpoint: string, options: RequestOptions = {}): Promise<ApiResponse> {
    const Real_URL = `${this.baseUrl}${endpoint}`;
    // const url = `${this.baseUrl}${endpoint}`;
    const proxyUrl = `https://10.12.192.36:8899/proxy/${Real_URL}`;
    const url = Real_URL;
    // 直接使用实例的 token
    const requestToken = this.token;
    
    const defaultOptions: RequestOptions = {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        ...options.headers
      }
    };

    // 添加 token
    if (requestToken) {
      defaultOptions.headers!['X-BLACKCAT-TOKEN'] = requestToken;
    }

    const fetchOptions: RequestInit = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions.headers,
        ...options.headers
      }
    } as RequestInit;

    // 对于 DELETE 请求，移除 Content-Type 和 body
    const isDelete = fetchOptions.method === 'DELETE';
    if (isDelete) {
      delete (fetchOptions.headers as Record<string, string>)['Content-Type'];
      delete fetchOptions.body;
    } else {
      // 处理 body（非 DELETE 请求）
      if (fetchOptions.body && typeof fetchOptions.body === 'object') {
        fetchOptions.body = JSON.stringify(fetchOptions.body);
      }
    }

    try {
      console.log(`📡 请求: ${fetchOptions.method} ${url}`);
      const response = await fetch(url, fetchOptions);
      
      // 处理响应：DELETE 请求可能返回空响应体或 204 No Content
      let data: any = {};
      const contentType = response.headers.get('content-type');
      const contentLength = response.headers.get('content-length');
      
      // 只有当响应有内容时才尝试解析 JSON
      if (contentType && contentType.includes('application/json')) {
        try {
          const text = await response.text();
          if (text) {
            data = JSON.parse(text);
          }
        } catch (parseError) {
          console.log('⚠️ JSON 解析失败，可能是空响应:', parseError);
        }
      } else if (contentLength && parseInt(contentLength) > 0) {
        // 如果有内容长度，尝试解析
        try {
          const text = await response.text();
          if (text) {
            data = JSON.parse(text);
          }
        } catch (parseError) {
          console.log('⚠️ JSON 解析失败:', parseError);
        }
      }
      
      // 204 No Content 或 200 OK 都视为成功
      if (!response.ok && response.status !== 204) {
        return {
          success: false,
          status: response.status,
          error: data.error || data.msg || data.message || '请求失败',
          data
        };
      }

      // DELETE 请求成功（204 或 200）
      return {
        success: true,
        status: response.status,
        data: data || {}
      };

    } catch (error: any) {
      console.error('❌ 请求异常:', error.message);
      return {
        success: false,
        error: error.message,
        data: null
      };
    }
  }

  // GET 请求
  async get(endpoint: string, params: Record<string, any> = {}): Promise<ApiResponse> {
    let url = endpoint;
    
    // 处理查询参数
    if (Object.keys(params).length > 0) {
      const searchParams = new URLSearchParams(params);
      url += `?${searchParams.toString()}`;
    }
    console.log('gettttt',url)
    return this.request(url, { method: 'GET' });
  }

  // POST 请求
  async post(endpoint: string, body: any = {}): Promise<ApiResponse> {
    return this.request(endpoint, {
      method: 'POST',
      body
    });
  }

  // PUT 请求
  async put(endpoint: string, body: any = {}): Promise<ApiResponse> {
    return this.request(endpoint, {
      method: 'PUT',
      body
    });
  }

  // DELETE 请求
  async delete(endpoint: string): Promise<ApiResponse> {
    return this.request(endpoint, { 
      method: 'DELETE',
      headers: {
        // DELETE 请求通常不需要 Content-Type
        'Accept': 'application/json'
      }
    });
  }
}

export default new ApiClient();

