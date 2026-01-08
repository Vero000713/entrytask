const secureUrl = (url: string | undefined): string => {
    if (!url) return '';
    // 如果已经是 https 就直接返回
    if (url.startsWith('https://')) return url;
    // 将 http 转为 https
    return url.replace('http://', 'https://');
  };

/**
 * 将 ISO 8601 日期字符串转换为 "14 May 2016 12:22" 格式
 * @param isoString - ISO 8601 格式的日期字符串，例如 "2025-12-29T04:27:49.419Z"
 * @returns 格式化后的日期字符串，例如 "29 Dec 2025 04:27"
 */
const formatDateTime = (isoString: string): string => {
  if (!isoString) return '';
  
  const date = new Date(isoString);
  
  // 检查日期是否有效
  if (isNaN(date.getTime())) return '';
  
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${day} ${month} ${year} ${hours}:${minutes}`;
};


// 转换数据格式的函数
const transformEventData = (events:any[])=>{
  return events.map((event)=>{
      return {
          id: event.id,
          title: event.name,
          username: event.creator.username,
          userAvatar: secureUrl(event.creator.avatar),
          channel: event.channel.name,
          beginTime: event.begin_time,
          endTime: event.end_time,
          description: event.description,
          images: event.images,
          likes_count: event.likes_count,
          goings_count: event.goings_count,
          me_likes: event.me_likes,
          me_going: event.me_going
      }
  })
  }

/**
 * 将 ISO 时间转换为 "Published X days ago" 格式（只处理天）
 * @param isoString ISO 时间字符串，如 '2025-12-29T04:27:49.419Z'
 * @returns 如 'Published 2 days ago'
 */
function formatDaysAgo(isoString: string): string {
  const now = new Date();
  const past = new Date(isoString);
  
  // 计算相差的天数
  const diffInMs = now.getTime() - past.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  
  // 处理无效时间
  if (isNaN(diffInDays) || diffInDays < 0) {
    return 'Published just now';
  }
  
  // 按天数返回
  if (diffInDays === 0) {
    return 'Published today';
  }
  
  if (diffInDays === 1) {
    return 'Published 1 day ago';
  }
  
  return `Published ${diffInDays} days ago`;
}

// 将时间转换为am/pm格式

function getAmPm(isoString: string): string {
  const date = new Date(isoString);
  const hours = date.getHours(); // 获取小时（0-23）
  
  // 判断上午或下午
  return hours < 12 ? 'am' : 'pm';
}

export { secureUrl, formatDateTime,transformEventData ,formatDaysAgo,getAmPm };