import React, { useState, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  LayoutAnimation,
  TouchableOpacity,

} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EventList, { EventListRef } from '../../components/EventList';
import Header from '../../components/Header';
import SearchDrawer from './components/searchDrawer';
import SearchResult from './components/searchResult';


const EventListPage = () => {
  const [showDrawer, setShowDrawer] = useState(false);
 
  const [searchParams, setSearchParams] = useState({
    date: 'ANYTIME',
    channel: { id: 0, name: 'ALL' },
  });
  const eventListRef = useRef<EventListRef>(null);
  const toggleDrawer = () => {
    console.log('1111111')
    // 配置 LayoutAnimation 滑动动画

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setShowDrawer(!showDrawer);
  };

  const searchHandle = (params: { date: string, channel: { id: number, name: string } }) => {
    console.log('searchHandle', params);
    // 更新 searchParams
    setSearchParams(params);
    // 直接传递 params 给 fetchEventsData，确保使用最新的参数
    eventListRef.current?.fetchEventsData(0, params);
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* 主要内容 */}
      <TouchableOpacity style={[
        styles.mainContent,
        { 
          transform: [
            { translateX: showDrawer ? 300 : 0 }
          ]
        }
      ]} >
        <Header  showHomeIcon={false}  handleShowDrawer={toggleDrawer} />
     
        <EventList ref={eventListRef} searchParams={searchParams} setSearchParams={setSearchParams} eventsType="all" />
      </TouchableOpacity>

      {/* 搜索抽屉  */}
      <View style={[
        styles.drawer,
        { 
          transform: [
            { translateX: showDrawer ? 0 : -300 }
          ]
        }
      ]}>
        <SearchDrawer showDrawer={showDrawer} setShowDrawer={setShowDrawer} searchParams={searchParams} setSearchParams={setSearchParams} onSearch={searchHandle} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    overflow: 'hidden', // 
   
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