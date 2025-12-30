import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Alert,
  Image,
} from 'react-native';
import {
  Card,
  Avatar,
  Badge,
  Divider,
  Button,
  ListItem,

} from '@rneui/themed';
import Header from '../../components/Header';

const { width } = Dimensions.get('window');

import Icon from 'react-native-vector-icons/FontAwesome';
import IconFA from 'react-native-vector-icons/FontAwesome';
import { SafeAreaView } from 'react-native-safe-area-context';
import {fetchEvents, fetchChannels, joinEvent, leaveEvent, likeEvent, unlikeEvent} from '../../services/eventList';

//react native 只支持https图片，所以需要将http转为https
const secureUrl = (url: string) => {
  if (!url) return null;
  // 如果已经是 https 就直接返回
  if (url.startsWith('https://')) return url;
  // 将 http 转为 https
  return url.replace('http://', 'https://');
};


const EventList = () => {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 格式化日期时间
  const formatDateRange = (beginTime: string, endTime: string) => {
    const begin = new Date(beginTime);
    const end = new Date(endTime);

    const formatDate = (date: Date) => {
      const day = date.getDate();
      const month = date.toLocaleString('en-US', { month: 'short' });
      const year = date.getFullYear();
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      return `${day} ${month} ${year} ${hours}:${minutes}`;
    };

    const beginStr = formatDate(begin);
    const endStr = formatDate(end);

    // 如果同一天，只显示一次日期
    if (begin.toDateString() === end.toDateString()) {
      return `${beginStr} - ${endStr}`;
    }
    return `${beginStr} - ${endStr}`;
  };

  // 转换 API 数据格式为组件需要的格式
  const transformEventData = (events: any[]) => {

    return events.map((event) => ({
      id: event.id.toString(),
      username: event.creator?.username || event.creator?.name || 'Unknown',
      channel: event.channel?.name || 'Unknown Channel',
      title: event.name,
      dateRange: formatDateRange(event.begin_time, event.end_time),
      description: event.description || '',
      isGoing: event.me_going || false,
      goingCount: event.goings_count || 0,
      likeCount: event.likes_count || 0,
      isLiked: event.me_likes || false,
      avatarUrl: event.creator?.avatar,
      location: event.location,
      locationDetail: event.location_detail,
      images: event.images || [],
    }));
  };
  // 请求事件列表
  useEffect(() => {


    const loadEvents = async () => {
      try {
        setLoading(true);
        const result = await fetchEvents();
        if (result.success && result.data?.events) {
          const transformedData = transformEventData(result.data.events);
          setActivities(transformedData);
        } else {
          Alert.alert('错误', result.message || '获取事件列表失败');
        }
      } catch (error) {
        console.error('加载事件失败:', error);
        Alert.alert('错误', '网络请求异常');
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  // 处理参加按钮点击
  const handleGoingPress = async (item: any) => {
    const eventId = item.id;
    const currentIsGoing = item.isGoing;
    
    // 乐观更新：先更新 UI
    setActivities(prevActivities => 
      prevActivities.map(activity => {
        if (activity.id === eventId) {
          const newIsGoing = !currentIsGoing;
          return {
            ...activity,
            isGoing: newIsGoing,
            goingCount: newIsGoing 
              ? activity.goingCount + 1 
              : Math.max(0, activity.goingCount - 1)
          };
        }
        return activity;
      })
    );

    try {
      // 调用相应的 API
      const result = currentIsGoing 
        ? await leaveEvent(eventId)
        : await joinEvent(eventId);

      if (!result.success) {
        // 如果 API 调用失败，回滚状态
        setActivities(prevActivities => 
          prevActivities.map(activity => {
            if (activity.id === eventId) {
              return {
                ...activity,
                isGoing: currentIsGoing,
                goingCount: item.goingCount
              };
            }
            return activity;
          })
        );
        Alert.alert('操作失败', result.error || '请稍后重试');
      }
    } catch (error) {
      // 如果发生异常，回滚状态
      setActivities(prevActivities => 
        prevActivities.map(activity => {
          if (activity.id === eventId) {
            return {
              ...activity,
              isGoing: currentIsGoing,
              goingCount: item.goingCount
            };
          }
          return activity;
        })
      );
      console.error('参加/离开事件失败:', error);
      Alert.alert('操作失败', '网络请求异常，请稍后重试');
    }
  };

  // 处理点赞按钮点击
  const handleLikePress = async (item: any) => {
    const eventId = item.id;
    const currentIsLiked = item.isLiked;
    
    // 乐观更新：先更新 UI
    setActivities(prevActivities => 
      prevActivities.map(activity => {
        if (activity.id === eventId) {
          const newIsLiked = !currentIsLiked;
          return {
            ...activity,
            isLiked: newIsLiked,
            likeCount: newIsLiked 
              ? activity.likeCount + 1 
              : Math.max(0, activity.likeCount - 1)
          };
        }
        return activity;
      })
    );

    try {
      // 调用相应的 API
      const result = currentIsLiked 
        ? await unlikeEvent(eventId)
        : await likeEvent(eventId);

      if (!result.success) {
        // 如果 API 调用失败，回滚状态
        setActivities(prevActivities => 
          prevActivities.map(activity => {
            if (activity.id === eventId) {
              return {
                ...activity,
                isLiked: currentIsLiked,
                likeCount: item.likeCount
              };
            }
            return activity;
          })
        );
        Alert.alert('操作失败', result.error || '请稍后重试');
      }
    } catch (error) {
      // 如果发生异常，回滚状态
      setActivities(prevActivities => 
        prevActivities.map(activity => {
          if (activity.id === eventId) {
            return {
              ...activity,
              isLiked: currentIsLiked,
              likeCount: item.likeCount
            };
          }
          return activity;
        })
      );
      console.error('点赞/取消点赞失败:', error);
      Alert.alert('操作失败', '网络请求异常，请稍后重试');
    }
  };

  // 渲染每个活动项
  const renderActivityItem = ({ item }: { item: any }) => (
    <View style={styles.cardItem}>
      {/* 用户信息行 */}
      <View style={styles.userRow}>
        <Image
          source={{ uri: secureUrl(item.avatarUrl) || '' }}
          style={styles.avatar}
        />
        <View style={styles.userInfo}>
          <Text style={styles.username}>{item.username}</Text>

        </View>
        <Text style={styles.channelName}>{item.channel}</Text>
      </View>


      {/* 活动标题 */}
      <Text style={styles.activityTitle}>{item.title}</Text>


      {/* 时间行 */}
      <View style={styles.timeRow}>
        <Image
          source={require('../../../assets/icons/time.png')} // 根据你的图片路径调整
          style={styles.smallIcon}
        />
        <Text style={styles.timeText}>{item.dateRange}</Text>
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
          onPress={() => handleGoingPress(item)}
        >

          <Image
            source={
              item.isGoing
                ? require('../../../assets/icons/fill_check.png')
                : require('../../../assets/icons/check.png')
            }
            style={styles.smallIcon}

          />
          <Text style={[
            styles.goingButtonText,
            item.isGoing && styles.goingButtonTextActive
          ]}>
            {item.isGoing ? 'I am going!' : `${item.goingCount} Going`}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.likeButton}
          onPress={() => handleLikePress(item)}
        >
          <Image
            source={
              item.isLiked
                ? require('../../../assets/icons/fill_heart.png')
                : require('../../../assets/icons/heart.png')
            }
            style={styles.smallIcon}

          />


          <Text style={styles.likeCount}>
            {item.isLiked ? 'Like it' : `${item.likeCount} Likes`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Header />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>加载中...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <ScrollView>
        <FlatList
          data={activities}
          renderItem={renderActivityItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>暂无事件</Text>
            </View>
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {

    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
    height: 50,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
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

  badge: {
    height: 20,
    paddingHorizontal: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  divider: {
    marginVertical: 12,
    backgroundColor: '#e0e0e0',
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
    marginBottom: 16,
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
  descriptionLabel: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
    marginBottom: 4,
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
    color: "#AC8EC9"
  },
  goingButtonText: {
    fontSize: 12,
    color: "#AC8EC9",

  },
  goingButtonTextActive: {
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
  separator: {
    height: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

export default EventList;