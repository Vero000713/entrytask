import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchEvents, joinEvent, leaveEvent, likeEvent, unlikeEvent } from '../services/eventList';
import EventCard from './EventCard';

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
export const transformEventData = (events: any[]) => {
  return events.map((event) => ({
    id: event.id.toString(),
    username: event.creator?.username || event.creator?.name || 'Unknown',
    channel: event.channel?.name || 'Unknown Channel',
    title: event.name,
    dateRange: formatDateRange(event.begin_time, event.end_time),
    beginTime: event.begin_time, // 添加开始时间用于判断是否过期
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

interface EventListProps {
  events?: any[]; // 外部传入的事件数据（已转换格式）
  loading?: boolean; // 外部传入的加载状态
  onEventsUpdate?: (updatedEvents: any[]) => void; // 当事件状态更新时的回调
  isLikesTab?: boolean; // 是否是 likes tab，用于取消点赞时移除事件
  isGoingTab?: boolean; // 是否是 going tab，用于取消参与时移除事件
  onLikeStatusChange?: (eventId: string, isLiked: boolean) => void; // 当点赞状态改变时的回调
  onGoingStatusChange?: (eventId: string, isGoing: boolean) => void; // 当参与状态改变时的回调
}

const EventList: React.FC<EventListProps> = ({ 
  events: externalEvents, 
  loading: externalLoading, 
  onEventsUpdate, 
  isLikesTab = false, 
  isGoingTab = false,
  onLikeStatusChange,
  onGoingStatusChange
}) => {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 如果提供了外部数据，使用外部数据；否则自己获取
  useEffect(() => {
    if (externalEvents !== undefined) {
      // 使用外部提供的数据
      setActivities(externalEvents);
      setLoading(false);
    } else {
      // 自己获取数据
      const loadEvents = async () => {
        try {
          setLoading(true);
          const result = await fetchEvents();
          if (result.success) {
            // 如果成功，即使没有 events 也设置为空数组，不显示错误
            if (result.data?.events) {
              const transformedData = transformEventData(result.data.events);
              setActivities(transformedData);
            } else {
              // 成功但没有 events，设置为空数组
              setActivities([]);
            }
          } else {
            // 只在真正失败时显示错误
            Alert.alert('错误', result.error || result.message || '获取事件列表失败');
          }
        } catch (error) {
          console.error('加载事件失败:', error);
          Alert.alert('错误', '网络请求异常');
        } finally {
          setLoading(false);
        }
      };

      loadEvents();
    }
  }, [externalEvents]);

  // 使用外部 loading 状态或内部 loading 状态
  const isLoading = externalLoading !== undefined ? externalLoading : loading;

  // 处理参加按钮点击
  const handleGoingPress = async (item: any) => {
    const eventId = item.id;
    const isCurrentlyGoing = item.isGoing;

    try {
      let result;
      if (isCurrentlyGoing) {
        // 如果当前是参与状态，调用离开事件 API
        result = await leaveEvent(eventId);
      } else {
        // 如果当前不是参与状态，调用参与事件 API
        result = await joinEvent(eventId);
      }

      if (result.success) {
        // API 调用成功，更新 activities 中对应事件的状态
        setActivities(prevActivities => {
          let updated;
          if (isCurrentlyGoing && isGoingTab) {
            // 如果是在 going tab 中取消参与，从列表中移除
            updated = prevActivities.filter(activity => activity.id !== eventId);
          } else {
            // 否则更新状态
            updated = prevActivities.map(activity =>
              activity.id === eventId
                ? {
                    ...activity,
                    isGoing: !isCurrentlyGoing,
                    goingCount: isCurrentlyGoing
                      ? Math.max(0, activity.goingCount - 1)
                      : activity.goingCount + 1,
                  }
                : activity
            );
          }
          // 如果有外部数据更新回调，调用它
          if (onEventsUpdate) {
            onEventsUpdate(updated);
          }
          // 通知父组件参与状态改变
          if (onGoingStatusChange) {
            onGoingStatusChange(eventId, !isCurrentlyGoing);
          }
          return updated;
        });
      } else {
        Alert.alert('错误', result.error || '操作失败');
      }
    } catch (error: any) {
      console.error('操作失败:', error);
      Alert.alert('错误', '网络请求异常');
    }
  };

  // 处理点赞按钮点击
  const handleLikePress = async (item: any) => {
    const eventId = item.id;
    const isCurrentlyLiked = item.isLiked;

    try {
      let result;
      if (isCurrentlyLiked) {
        // 如果当前是点赞状态，调用取消点赞 API
        result = await unlikeEvent(eventId);
      } else {
        // 如果当前不是点赞状态，调用点赞 API
        result = await likeEvent(eventId);
      }

      if (result.success) {
        // API 调用成功，更新 activities 中对应事件的状态
        setActivities(prevActivities => {
          let updated;
          if (isCurrentlyLiked && isLikesTab) {
            // 如果是在 likes tab 中取消点赞，从列表中移除
            updated = prevActivities.filter(activity => activity.id !== eventId);
          } else {
            // 否则更新状态
            updated = prevActivities.map(activity =>
              activity.id === eventId
                ? {
                    ...activity,
                    isLiked: !isCurrentlyLiked,
                    likeCount: isCurrentlyLiked
                      ? Math.max(0, activity.likeCount - 1)
                      : activity.likeCount + 1,
                  }
                : activity
            );
          }
          // 如果有外部数据更新回调，调用它
          if (onEventsUpdate) {
            onEventsUpdate(updated);
          }
          // 通知父组件点赞状态改变
          if (onLikeStatusChange) {
            onLikeStatusChange(eventId, !isCurrentlyLiked);
          }
          return updated;
        });
      } else {
        Alert.alert('错误', result.error || '操作失败');
      }
    } catch (error: any) {
      console.error('操作失败:', error);
      Alert.alert('错误', '网络请求异常');
    }
  };

  // 渲染每个活动项
  const renderActivityItem = ({ item }: { item: any }) => (
    <EventCard
      item={item}
      onGoingPress={handleGoingPress}
      onLikePress={handleLikePress}
    />
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView>
      <FlatList
        data={activities}
        renderItem={renderActivityItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No events</Text>
          </View>
        }
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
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

