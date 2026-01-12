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
import SearchResult from './components/searchResult';
// 启用 Android 的 LayoutAnimation


const EventListPage = () => {
  const [showDrawer, setShowDrawer] = useState(false);
  const [searchTrigger, setSearchTrigger] = useState(0);
 
  const [searchParams, setSearchParams] = useState({
    date: 'ANYTIME',
    channel: { id: 0, name: 'ALL' },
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
     
        <EventList searchParams={searchParams} setSearchParams={setSearchParams} searchTrigger={searchTrigger} eventsType="all" />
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
        <SearchDrawer showDrawer={showDrawer} setShowDrawer={setShowDrawer} searchParams={searchParams} setSearchParams={setSearchParams} onSearch={() => setSearchTrigger(prev => prev + 1)} />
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