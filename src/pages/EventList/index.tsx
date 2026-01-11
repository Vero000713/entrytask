import React from 'react';
import { useEffect,useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../../components/Header';
import  EventCard from '../../components/EventCard';
import EventList from '../../components/EventList';
import { fetchEvents } from '../../services/eventList';
import { transformEventData } from '../../utils/formats';
import ErrorCard from '../../components/ErrorCard';
import SearchDrawer from './components/searchDrawer';
const EventListPage = () => {
  // 事件列表
  const [eventsList,setEventsList]=useState<any[]>([]);
   // 请求事件列表数据

   useEffect(()=>{      
    fetchEvents({limit:10}).then((res)=>{
        if(res.success&&res.data?.events){
            // setEventsList(transformEventData(res.data.events));
            setEventsList([]);
        }
    }).catch((err)=>{
        console.log('fetchEvents error',err);
    })
},[])

  return (
    <SafeAreaView style={styles.container}>
      <Header />
        {/* <EventList eventsType="all" /> */}
      <SearchDrawer />
  
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
  },
});

export default EventListPage;