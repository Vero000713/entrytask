import { View, Text, StyleSheet, ScrollView } from 'react-native';
import EventCard from './EventCard';
import { secureUrl, transformEventData } from '../utils/formats';
import { joinEvent, fetchEvents, leaveEvent, unlikeEvent, likeEvent } from '../services/eventList';
import { useEffect, useState } from 'react';
import { FlatList } from 'react-native';
import ErrorCard from './ErrorCard';
import LoadingCard from './LoadingCard';

interface EventListProps {

    eventsType: 'all' | 'past' | 'liked' | 'going';
}


const EventList = ({ eventsType }: EventListProps) => {
    // 事件列表
    const [Activities, setActivities] = useState<any[]>();
    const [isLoading, setIsLoading] = useState(false);

    // 根据事件类型请求事件列表
    useEffect(() => {
        setIsLoading(true);
        if (eventsType === 'all') {
            fetchEvents({
               
                limit: 10, 
            }).then((res) => {
                if (res.success && res.data?.events) {
                    // 转换数据格式，将 channel 对象转换为字符串
                    const transformedEvents = transformEventData(res.data.events);
                    setActivities(transformedEvents);
                }
            }).catch((err) => {
                console.log('fetchEvents error', err);
            })
                .finally(() => {
                    setIsLoading(false);
                });
        }
    }, []);

    const handleRetryPress = () => {
        console.log('handleRetryPress');
    }



    return (
        <View>
            {isLoading ? (
                // 1: 正在加载中
                <LoadingCard />
            ) : Activities && Activities.length > 0 ? (
                // 2: 加载完成且有数据
                <FlatList
                    data={Activities}
                    renderItem={({ item }) => (
                        <EventCard item={item} />
                    )}
                    keyExtractor={(item) => item.id.toString()}
                />
            ) : (
                // 3: 加载完成但没数据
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