// eventDetail.ts
import api from './basic.js';

/**
 * 获取单个事件详情
 * GET /entrytask/api/v1/events/{id}
 * @param eventId 事件id
 */
async function fetchEventDetail(eventId: string | number) {
  try {
    // 调用GET方法，传入路径参数
    const result = await api.get(`/events/${eventId}`);
    
    if (result.success && result.data) {
      return {
        success: true,
        data: (result.data as any).data,
        status: result.status,
        message: '获取成功'
      };
    } else {
      console.log('❌ 获取事件详情失败:', result.error);
      return {
        success: false,
        error: result.error,
        status: result.status,
        message: '获取失败'
      };
    }
  } catch (error: any) {
    console.error('❌ 获取事件详情异常:', error);
    return {
      success: false,
      error: error.message,
      status: 0,
      message: '网络请求异常'
    };
  }
}

export { fetchEventDetail };

