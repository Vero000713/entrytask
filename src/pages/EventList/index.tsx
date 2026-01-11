import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  LayoutAnimation,

} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EventList from '../../components/EventList';
import Header from '../../components/Header';
import SearchDrawer from './components/searchDrawer';

// 启用 Android 的 LayoutAnimation


const EventListPage = () => {
  const [showDrawer, setShowDrawer] = useState(false);
 
  const [searchParams, setSearchParams] = useState({
    date: '',
    channel: '',
  });
  const toggleDrawer = () => {
    console.log('1111111')
    // 配置 LayoutAnimation
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowDrawer(!showDrawer);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 主要内容 */}
      <View style={[
        styles.mainContent,
        { 
          transform: [
            { translateX: showDrawer ? 300 : 0 }
          ]
        }
      ]}>
        <Header  showHomeIcon={false}  handleShowDrawer={toggleDrawer} />
        <EventList eventsType="all" />
      </View>

      {/* 侧边抽屉 - 绝对定位 */}
      <View style={[
        styles.drawer,
        { 
          transform: [
            { translateX: showDrawer ? 0 : -300 }
          ]
        }
      ]}>
        <SearchDrawer  searchParams={searchParams} setSearchParams={setSearchParams} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    overflow: 'hidden', // 防止动画时内容溢出
  },
  mainContent: {
    flex: 1,
    width: '100%',
    zIndex: 1,
  },
  drawer: {
    position: 'absolute',
    top: 62,
    left: 0,
    bottom: 0,
    width: 300,
    backgroundColor: '#f5f5f5',
    zIndex: 2,
    // 添加阴影效果
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

});

export default EventListPage;