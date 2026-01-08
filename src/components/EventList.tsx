import {View, Text,StyleSheet,ScrollView } from 'react-native';
import EventCard from './EventCard';
import {secureUrl} from '../utils/formats';
import { joinEvent ,fetchEvents,leaveEvent,unlikeEvent,likeEvent} from '../services/eventList';
import { useEffect ,useState} from 'react';
import { FlatList } from 'react-native';
import ErrorCard from './ErrorCard';


const EventList=({eventsList}:{eventsList:any[]})=>{
    // 事件列表
    const [Activities,setActivities]=useState<any[]>(eventsList);
    
    // 异步请求到数据再传进来，不然是初始化的空数组
    useEffect(()=>{
        setActivities(eventsList);
    },[eventsList]);
    
    const handleRetryPress=()=>{
        console.log('handleRetryPress');
    }

    // 处理参与按钮
    const handleGoingPress=(eventId:string,me_going:boolean)=>{
        // 根据参与状态决定调用的api函数
        if(me_going){
            leaveEvent(eventId).then((res)=>{
               setActivities((prevActivities:any[])=>prevActivities.map(event=>event.id==eventId?{...event,me_going:false}:event))
            }).catch((err)=>{
                console.log('handleLeaveEvent error',err);
            })
        }else{
            joinEvent(eventId).then((res)=>{
                setActivities((prevActivities:any[])=>prevActivities.map(event=>event.id==eventId?{...event,me_going:true}:event))
            }).catch((err)=>{
                console.log('handleJoinEvent error',err);
            })
        }
    }
    // 处理点赞按钮
    const handleLikePress=(eventId:string,me_likes:boolean)=>{
        if(me_likes){
            unlikeEvent(eventId).then((res)=>{
                setActivities((prevActivities:any[])=>prevActivities.map(event=>event.id==eventId?{...event,me_likes:false}:event))
            }).catch((err)=>{
                console.log('handleUnlikeEvent error',err);
            })
        }else{
            likeEvent(eventId).then((res)=>{
                setActivities((prevActivities:any[])=>prevActivities.map(event=>event.id==eventId?{...event,me_likes:true}:event))
            }).catch((err)=>{
                console.log('handleLikeEvent error',err);
            })
        }
    }

    return(
        Activities.length > 0 ? (   
        <FlatList
        data={Activities}
        renderItem={({item})=><EventCard item={item} onGoingPress={() => handleGoingPress(item.id,item.me_going)} onLikePress={() => handleLikePress(item.id,item.me_likes)}/>}
        />
    ) : (
        <ErrorCard errorType="noActivity" onRetryPress={handleRetryPress} />
    )
  
    
   
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
});


export default EventList;