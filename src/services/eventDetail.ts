// eventDetail.ts
import api from './basic';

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

/**
 * 获取单个事件的参与者
 * GET /entrytask/api/v1/events/{id}/participants
 * @param eventId 事件id
 */
async function fetchEventParticipants(eventId: string | number) {
  try {
    const result = await api.get(`/events/${eventId}/participants`);
    
    if (result.success && result.data) {
      return {
        success: true,
        data: (result.data as any)?.data,
        status: result.status,
        message: '获取成功'
      };
    } else {
      console.log('❌ 获取参与者失败:', result.error);
      return {
        success: false,
        error: result.error,
        status: result.status,
        message: '获取失败'
      };
    }
  } catch (error: any) {
    console.error('❌ 获取参与者异常:', error);
    return {
      success: false,
      error: error.message,
      status: 0,
      message: '网络请求异常'
    };
  }
}

/**
 * 获取单个事件的点赞者
 * GET /entrytask/api/v1/events/{id}/likes
 * @param eventId 事件id
 */
async function fetchEventLikes(eventId: string | number) {
  try {
    const result = await api.get(`/events/${eventId}/likes`);
    
    if (result.success && result.data) {
      return {
        success: true,
        data: (result.data as any)?.data,
        status: result.status,
        message: '获取成功'
      };
    } else {
      console.log('❌ 获取点赞者失败:', result.error);
      return {
        success: false,
        error: result.error,
        status: result.status,
        message: '获取失败'
      };
    }
  } catch (error: any) {
    console.error('❌ 获取点赞者异常:', error);
    return {
      success: false,
      error: error.message,
      status: 0,
      message: '网络请求异常'
    };
  }
}

/**
 * 获取单个事件评论
 * GET /entrytask/api/v1/events/{id}/comments
 * @param eventId 事件id
 */
async function fetchEventComments(eventId: string | number) {
  try {
    const result = await api.get(`/events/${eventId}/comments`);
    
    if (result.success && result.data) {
      return {
        success: true,
        data: (result.data as any)?.data,
        status: result.status,
        message: '获取成功'
      };
    } else {
      console.log('❌ 获取评论失败:', result.error);
      return {
        success: false,
        error: result.error,
        status: result.status,
        message: '获取失败'
      };
    }
  } catch (error: any) {
    console.error('❌ 获取评论异常:', error);
    return {
      success: false,
      error: error.message,
      status: 0,
      message: '网络请求异常'
    };
  }
}

/**
 * 发表评论
 * POST /entrytask/api/v1/events/{id}/comments
 * @param eventId 事件id
 * @param comment 评论内容
 */
async function postEventComment(eventId: string | number, comment: string) {
  try {
    const result = await api.post(`/events/${eventId}/comments`, {
      comment: comment
    });
    
    if (result.success && result.data) {
      return {
        success: true,
        data: (result.data as any)?.data,
        status: result.status,
        message: '发表成功'
      };
    } else {
      console.log('❌ 发表评论失败:', result.error);
      return {
        success: false,
        error: result.error,
        status: result.status,
        message: '发表失败'
      };
    }
  } catch (error: any) {
    console.error('❌ 发表评论异常:', error);
    return {
      success: false,
      error: error.message,
      status: 0,
      message: '网络请求异常'
    };
  }
}





export { fetchEventDetail, fetchEventParticipants, fetchEventLikes, fetchEventComments, postEventComment };

