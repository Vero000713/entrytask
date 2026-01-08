import { View, Text, StyleSheet, ScrollView } from 'react-native';
import EventCard from './EventCard';
import { secureUrl, transformEventData } from '../utils/formats';
import { joinEvent, fetchEvents, leaveEvent, unlikeEvent, likeEvent } from '../services/eventList';
import { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import ErrorCard from './ErrorCard';

interface EventListProps {
    eventsType: 'all' | 'past' | 'liked' | 'going';
}


const EventList = ({ eventsType }: EventListProps) => {
    // 事件列表
    const [Activities, setActivities] = useState<any[]>();


    // 根据事件类型请求事件列表
    useEffect(() => {
        if (eventsType === 'all') {
            fetchEvents().then((res) => {
                if (res.success && res.data?.events) {
                    // 转换数据格式，将 channel 对象转换为字符串
                    const transformedEvents = transformEventData(res.data.events);
                    setActivities(transformedEvents);
                }
            }).catch((err) => {
                console.log('fetchEvents error', err);
            })
        }
    }, []);

    const handleRetryPress = () => {
        console.log('handleRetryPress');
    }



    return (
        <View>
            {Activities && Activities.length > 0 ? (
                <FlatList
                    data={Activities}
                    renderItem={({ item }) => (
                        <EventCard 
                            item={item} 
                     
                        />
                    )}
                    keyExtractor={(item) => item.id.toString()}
                />
            ) : (
                <ErrorCard 
                    errorType="noActivity" 
                    onRetryPress={handleRetryPress} 
                />
            )}
        </View>
    )
    
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
});


export default EventList;