// eventList.ts
import api from './basic';

interface FetchEventsOptions {
  channels?: string | string[];
  offset?: number;
  limit?: number;
  before?: string | null;
  after?: string | null;
}

interface FetchEventsResponse {
  success: boolean;
  data?: any;
  status?: number;
  message?: string;
  error?: string;
}

/**
 * 获取事件列表
 */
export async function fetchEvents(options: FetchEventsOptions = {}): Promise<FetchEventsResponse> {
  const {
    channels = '',
    offset = 0,
    limit = 10,
    before = null,
    after = null
  } = options;

  // 使用导出的 API 实例（token 会通过请求拦截器自动添加）
  
  // 构建查询参数
  const queryParams: Record<string, any> = {};
  
  if (channels) {
    // 处理channels参数，支持字符串和数组
    if (Array.isArray(channels)) {
      queryParams.channels = channels.join(',');
    } else {
      queryParams.channels = channels;
    }
  }
  
  if (offset > 0) {
    queryParams.offset = offset;
  }
  
  if (limit && limit !== 10) {
    queryParams.limit = limit;
  }
  
  if (before) {
    queryParams.before = before;
  }
  
  if (after) {
    queryParams.after = after;
  }

  try {
    // 调用GET方法，传入查询参数
    const result = await api.get('/events', queryParams);
    
    if (result.success) {
   
      return {
        success: true,
        data: (result.data as any)?.data,
        status: result.status,
        message: '获取成功'
      };
    } else {
      console.log('❌ 获取事件列表失败:', result.error);
      return {
        success: false,
        error: result.error,
        status: result.status,
        message: '获取失败'
      };
    }
  } catch (error: any) {
    console.error('❌ 获取事件列表异常:', error);
    return {
      success: false,
      error: error.message,
      status: 0,
      message: '网络请求异常'
    };
  }
}

/**
 * 获取频道列表
 */
export async function fetchChannels(): Promise<any> {
  // 使用导出的 API 实例（token 会通过请求拦截器自动添加）
  const result = await api.get('/channels');
  
  if (result.success) {
    console.log('✅ 获取频道成功:', result.data);
    return result.data;
  } else {
    console.log('❌ 获取频道失败:', result.error);
    return null;
  }

}

/**
 * 参与事件
 * POST /events/{id}/participants
 */
export async function joinEvent(eventId: string | number) {
  // 使用导出的 API 实例（token 会通过请求拦截器自动添加）
  return api.post(`/events/${eventId}/participants`);
}

/**
 * 离开事件
 * DELETE /events/{id}/participants
 */
export async function leaveEvent(eventId: string | number) {
  // 使用导出的 API 实例（token 会通过请求拦截器自动添加）
  return api.delete(`/events/${eventId}/participants`);
}

/**
 * 点赞事件
 * POST /events/{id}/likes
 */
export async function likeEvent(eventId: string | number) {
  // 使用导出的 API 实例（token 会通过请求拦截器自动添加）
  return api.post(`/events/${eventId}/likes`);
}

/**
 * 取消点赞事件
 * DELETE /events/{id}/likes
 */
export async function unlikeEvent(eventId: string | number) {
  // 使用导出的 API 实例（token 会通过请求拦截器自动添加）
  return api.delete(`/events/${eventId}/likes`);
}

export { fetchEvents, fetchChannels, joinEvent, leaveEvent, likeEvent, unlikeEvent };

