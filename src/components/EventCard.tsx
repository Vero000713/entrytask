import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
//react native 只支持https图片，所以需要将http转为https
const secureUrl = (url: string | undefined): string => {
  if (!url) return '';
  // 如果已经是 https 就直接返回
  if (url.startsWith('https://')) return url;
  // 将 http 转为 https
  return url.replace('http://', 'https://');
};

interface EventCardProps {
  item: {
    id: string;
    username: string;
    channel: string;
    title: string;
    dateRange: string;
    description: string;
    isGoing: boolean;
    goingCount: number;
    likeCount: number;
    isLiked: boolean;
    avatarUrl?: string;
    location?: string;
    locationDetail?: string;
    images?: string[];
  };
  onGoingPress: (item: any) => void;
  onLikePress: (item: any) => void;
}

const EventCard: React.FC<EventCardProps> = ({ item, onGoingPress, onLikePress }) => {
  const navigation = useNavigation<any>();
  const onEventCardPress = (item: any) => {
    navigation.navigate('EventDetail', { eventId: item.id });
  };
  return (
    <TouchableOpacity onPress={() => onEventCardPress(item)}>
    <View style={styles.cardItem}>
      {/* 用户信息行 */}
      <View style={styles.userRow}>
        <Image
          source={{ uri: secureUrl(item.avatarUrl) }}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.username}>{item.username}</Text>
        </View>
        <Text style={styles.channelName}>{item.channel}</Text>
      </View>

      {/* 活动标题和时间行 */}
      <View style={styles.titleTimeContainer}>
        <View style={styles.titleTimeContent}>
          {/* 活动标题 */}
          <Text style={styles.activityTitle}>{item.title}</Text>

          {/* 时间行 */}
          <View style={styles.timeRow}>
            <Image
              source={require('../assets/icons/time.png')}
              style={styles.smallIcon}
            />
            <Text style={styles.timeText}>{item.dateRange}</Text>
          </View>
        </View>
        {/* 第一张图片（如果存在） */}
        {item.images && item.images.length > 0 && (
          <Image
            source={{ uri: secureUrl(item.images[0]) }}
            style={styles.firstImage}
          />
        )}
      </View>

      {/* 描述 */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionText} numberOfLines={3}>
          {item.description}
        </Text>
      </View>

      {/* 操作按钮行 */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.goingButton, item.isGoing && styles.goingButtonActive]}
          onPress={() => onGoingPress(item)}
        >
          <Image
            source={
              item.isGoing
                ? require('../assets/icons/fill_check.png')
                : require('../assets/icons/check.png')
            }
            style={styles.smallIcon}
          />
          <Text style={item.isGoing ? styles.goingButtonTextActive : styles.goingButtonText}>
            {item.isGoing ? 'I am going!' : `${item.goingCount} Going`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.likeButton}
          onPress={() => onLikePress(item)}
        >
          <Image
            source={
              item.isLiked
                ? require('../assets/icons/fill_heart.png')
                : require('../assets/icons/heart.png')
            }
            style={styles.smallIcon}
          />
          <Text style={item.isLiked ? styles.likeCountActive : styles.likeCount}>
            {item.isLiked ? 'I like it' : `${item.likeCount} Likes`}
          </Text>
          <Text>{item.isLiked}</Text>
        </TouchableOpacity>
      </View>
    </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E8E8E8",
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    marginRight: 12,
    height: 20,
    width: 20,
    borderRadius: 10,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  channelName: {
    paddingRight: 10,
    paddingLeft: 10,
    height: 20,
    lineHeight: 20,
    fontSize: 12,
    color: '#8C6AAE',
    marginTop: 2,
    borderRadius: 20,
    borderColor: "#D3C1E5",
    borderWidth: 1,
  },
  titleTimeContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleTimeContent: {
    flex: 1,
    marginRight: 12,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
    lineHeight: 24,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  firstImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  smallIcon: {
    width: 12,
    height: 12,
    marginRight: 8,
  },
  timeText: {
    fontSize: 12,
    color: '#8560A9',
  },
  descriptionContainer: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  goingButtonActive: {
    // Active state styling if needed
  },
  goingButtonText: {
    fontSize: 12,
    color: "#AC8EC9",
  },
  goingButtonTextActive: {
    fontSize: 12,
    color: 'black'
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  likeCount: {
    fontSize: 12,
    color: "#AC8EC9",
  },
  likeCountActive: {
    color: 'black',
    fontSize: 12,
  },
});

export default EventCard;

