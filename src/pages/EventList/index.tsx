import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  Card,
  Avatar,
  Badge,
  Icon,
  Divider,
  Button,
  ListItem,
} from '@rneui/themed';
import Header from '../../components/Header';

const { width } = Dimensions.get('window');

const EventList = () => {
  // 模拟数据
  const activities = [
    {
      id: '1',
      username: 'Username',
      channel: 'Channel name',
      title: 'Activity Title Name Make it Longer\nMay Longer than One Line',
      dateRange: '14 May 2016 12:22 - 14 May 2016 18:00',
      description: 'Vivamus sagittis, diam in lobortis, sapien arcu mattis erat, vel aliquet sem urna et risus. Ut feugiat sapien mi potenti...',
      isGoing: false,
      goingCount: 0,
      likeCount: 0,
      avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: '2',
      username: 'Username',
      channel: 'Channel name longer',
      title: 'Activity Title Name Make it Longer May',
      dateRange: '14 May 2016 - 14 May 2016',
      description: 'Vivamus sagittis, diam in lobortis, sapien arcu mattis erat, vel aliquet sem urna et risus. Ut feugiat sapien ...',
      isGoing: true,
      goingCount: 6,
      likeCount: 10,
      avatarUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: '3',
      username: 'Username',
      channel: 'Channel name longer',
      title: 'Activity Title Name Make it',
      dateRange: '15 May 2016 09:00 - 15 May 2016 17:00',
      description: 'Vivamus sagittis, diam in lobortis, sapien arcu mattis erat, vel aliquet sem urna et risus.',
      isGoing: false,
      goingCount: 0,
      likeCount: 3,
      avatarUrl: 'https://randomuser.me/api/portraits/men/67.jpg',
    },
  ];

  // 处理参加按钮点击
  const handleGoingPress = (item: { title: any; }) => {
    console.log('Going pressed for:', item.title);
    // 这里可以添加状态更新逻辑
  };

  // 处理点赞按钮点击
  const handleLikePress = (item: { title: any; }) => {
    console.log('Like pressed for:', item.title);
    // 这里可以添加状态更新逻辑
  };

  // 渲染每个活动项
  const renderActivityItem = ({ item }: { item: any }) => (
    <View style={styles.cardItem}>
      {/* 用户信息行 */}
      <View style={styles.userRow}>
        <Avatar
          rounded
          source={{ uri: item.avatarUrl }}
          size="small"
          containerStyle={styles.avatar}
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
        <Icon
          name="calendar"
          type="font-awesome"
          size={16}
          color="#666"
          containerStyle={styles.timeIcon}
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
          <Icon
            name="check"
            type="font-awesome"
            size={16}
            color={item.isGoing ? '#fff' : '#4CAF50'}
          />
          <Text style={[
            styles.goingButtonText,
            item.isGoing && styles.goingButtonTextActive
          ]}>
            {item.goingCount > 0 ? `${item.goingCount} Going` : 'I am going!'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.likeButton}
          onPress={() => handleLikePress(item)}
        >
          <Icon
            name="heart"
            type="font-awesome"
            size={16}
            color="#FF5252"
          />
          {/* <Text style={styles.likeCount}>
            {item.likeCount > 0 ? `${item.likeCount} Likes` : 'Like it'}
          </Text> */}
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
    <Header />
    <ScrollView >
    

      <FlatList
        data={activities}
        renderItem={renderActivityItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </ScrollView>
    </View >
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
    height:50,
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
  cardItem:{
    padding:20,
    borderBottomWidth:1,
    borderBottomColor:"#E8E8E8",
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    marginRight: 12,
    height:20,
    width:20,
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

    paddingRight:10,
    paddingLeft:10,
    height:20,
    lineHeight:20,
    fontSize: 12,
    color: '#8C6AAE',
    marginTop: 2,
    borderRadius:20,
    borderColor:"#D3C1E5",
    borderWidth:1,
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
  timeIcon: {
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
    color:"#AC8EC9"
  },
  goingButtonText: {
    marginLeft: 8,

  },
  goingButtonTextActive: {
      color:"#AC8EC9"
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,

  },
  likeCount: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '600',
    color: '#FF5252',
  },
  separator: {
    height: 8,
  },
});

export default EventList;