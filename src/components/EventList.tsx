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
    const [hasMore, setHasMore] = useState(false);
    const [isLoadingError, setIsLoadingError] = useState(false);
    //设置两个loading
        // loadmore.isloading 不发请求，catch
    const loadMoreEvents = () => {
        console.log('loadMoreEvents');
        fetchEvents({
            limit: 10,
            offset: Activities?.length || 0,
        }).then((res) => {
            if (res.success && res.data?.events) {
                const transformedEvents = transformEventData(res.data.events);
                setActivities([...(Activities || []), ...(transformedEvents || [])]);
        
            }
        });
    }
    // 根据事件类型请求事件列表
    useEffect(() => {
        setIsLoading(true);
        if (eventsType === 'all') {
            fetchEvents({  
                        
                limit: 10, 
            }).then((res) => {
                if (res.success && res.data?.events) {
                    console.log('res.data.events',res.data.hasMore);
                    // 转换数据格式，将 channel 对象转换为字符串
                    const transformedEvents = transformEventData(res.data.events);
                    setActivities(transformedEvents);
                    // 设置 hasMore 状态
                    setHasMore(res.data.hasMore || false);
                }
                else{
                   
                    setIsLoading(false);
                }
            }).catch((err) => {
                console.log('fetchEvents error', err);
                setIsLoadingError(true);
                setIsLoading(false);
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
                    ListFooterComponent={
                        <Text style={styles.hasMoreText}>
                            {hasMore ? 'loading...' : 'no more data~'}</Text>
                    }
                    onEndReached={loadMoreEvents}
                    onEndReachedThreshold={0.1} // 距离底部10%时触发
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
    hasMoreText: {
        fontSize: 14,
        color: 'black',
        textAlign: 'center',
        padding: 10,
    },
    errorText: {
        fontSize: 14,
        color: 'red',
        textAlign: 'center',
        padding: 10,
    },
});


export default EventList;