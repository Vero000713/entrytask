import api from './basic.js';

/**
 * 获取用户相关事件信息
 * @param type 事件类型：'liked' | 'going' | 'past'
 * @param options 其他选项：offset, limit
 */
async function fetchUserEvents(
  type: 'liked' | 'going' | 'past',
  options: { offset?: number; limit?: number } = {}
) {
  const { offset = 0, limit = 10 } = options;

  // 使用导出的 API 实例（token 会通过请求拦截器自动添加）

  // 构建查询参数
  const queryParams: any = {
    type,
  };

  if (offset > 0) {
    queryParams.offset = offset;
  }

  if (limit && limit !== 10) {
    queryParams.limit = limit;
  }

  try {
    // 调用GET方法，传入查询参数
    const result = await api.get('/user/events', queryParams);

    if (result.success) {
      return {
        success: true,
        data: (result.data as any)?.data || result.data,
        status: result.status,
        message: '获取成功',
      };
    } else {
      console.log('❌ 获取用户事件列表失败:', result.error);
      return {
        success: false,
        error: result.error,
        status: result.status,
        message: '获取失败',
      };
    }
  } catch (error: any) {
    console.error('❌ 获取用户事件列表异常:', error);
    return {
      success: false,
      error: error.message,
      status: 0,
      message: '网络请求异常',
    };
  }
}

export { fetchUserEvents };

