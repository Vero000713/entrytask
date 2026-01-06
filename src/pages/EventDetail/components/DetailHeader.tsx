import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';

// react native 只支持https图片，所以需要将http转为https
const secureUrl = (url: string | undefined): string => {
  if (!url) return '';
  // 如果已经是 https 就直接返回
  if (url.startsWith('https://')) return url;
  // 将 http 转为 https
  return url.replace('http://', 'https://');
};

// 格式化时间为 "Published X days ago" 格式
const formatTimeAgo = (createTime: string): string => {
  const now = new Date();
  const createDate = new Date(createTime);
  const diffTime = Math.abs(now.getTime() - createDate.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    if (diffHours === 0) {
      const diffMinutes = Math.floor(diffTime / (1000 * 60));
      return diffMinutes <= 1 ? 'Published just now' : `Published ${diffMinutes} minutes ago`;
    }
    return diffHours === 1 ? 'Published 1 hour ago' : `Published ${diffHours} hours ago`;
  } else if (diffDays === 1) {
    return 'Published 1 day ago';
  } else {
    return `Published ${diffDays} days ago`;
  }
};

interface DetailHeaderProps {
  event: {
    name: string;
    channel?: {
      name: string;
    };
    creator?: {
      username: string;
      avatar?: string;
    };
    create_time: string;
  };
}

const DetailHeader: React.FC<DetailHeaderProps> = ({ event }) => {
  return (
    <View style={styles.container}>
      {/* Channel Name Tag */}
      {event.channel && (
        <View style={styles.channelTag}>
          <Text style={styles.channelText}>{event.channel.name}</Text>
        </View>
      )}

      {/* Activity Title */}
      <Text style={styles.activityTitle}>{event.name}</Text>

      {/* Publisher Information */}
      <View style={styles.publisherRow}>
        <Image
          source={{ uri: secureUrl(event.creator?.avatar) }}
          style={styles.avatar}
        />
        <View style={styles.publisherInfo}>
          <Text style={styles.username}>{event.creator?.username || 'Unknown'}</Text>
          <Text style={styles.publishTime}>{formatTimeAgo(event.create_time)}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',

  },
  channelTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D3C1E5',
    marginBottom: 12,
  },
  channelText: {
    fontSize: 12,
    color: '#8C6AAE',
    fontWeight: '500',
  },
  activityTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    lineHeight: 28,
  },
  publisherRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  publisherInfo: {
    flex: 1,
  },
  username: {
    fontSize: 14,
    color: '#67616D',
    marginBottom: 4,
  },
  publishTime: {
    fontSize: 12,
    color: '#BABABA',
  },
});

export default DetailHeader;

