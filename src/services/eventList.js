// event-list.js
import ApiClient from './basic.js'; 


/**
 * 获取事件列表
 */
async function fetchEvents(options = {}) {
  const {
    token = '78a32ac6c8ff28471a6dbd2f2d4ff0a4', // 默认token
    channels = '',
    offset = 0,
    limit = 10,
    before = null,
    after = null
  } = options;

  // 创建API实例
  const api = new ApiClient(token);
  
  // 构建查询参数
  const queryParams = {};
  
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
      console.log('✅ 获取事件列表成功，数量:', 11111);
      return {
        success: true,
        data: result.data.data,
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
  } catch (error) {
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
 * 获取频道列表（
 */
async function fetchChannels() {
  const token = '54124fd193858e46df9a308deb343d9b';
  const api = new ApiClient(token);
  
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
 async function joinEvent(eventId) {
  return this.post(`/events/${eventId}/participants`);
}

/**
 * 离开事件
 * DELETE /events/{id}/participants

 */
async function leaveEvent(eventId) {
  return this.delete(`/events/${eventId}/participants`);
}

/**
 * 点赞事件
 * POST /events/{id}/likes

 */
async function likeEvent(eventId) {
  return this.post(`/events/${eventId}/likes`);
}

/**
 * 取消点赞事件
 * DELETE /events/{id}/likes
 */
async function unlikeEvent(eventId) {
  return this.delete(`/events/${eventId}/likes`);
}




// fetchChannels().then((data) => {
//   console.log(data);
// });
fetchEvents().then((data) => {
  console.log(data);
});
export { fetchEvents, fetchChannels };