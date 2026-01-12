import { View, Text, StyleSheet, ScrollView } from 'react-native';
import EventCard from './EventCard';
import { secureUrl, transformEventData } from '../utils/formats';
import { joinEvent, fetchEvents, leaveEvent, unlikeEvent, likeEvent } from '../services/eventList';
import { useEffect, useState, useMemo, useRef } from 'react';
import { FlatList } from 'react-native';
import ErrorCard from './ErrorCard';
import LoadingCard from './LoadingCard';
import SearchResult from '../pages/EventList/components/searchResult';
interface EventListProps {

    eventsType: 'all' | 'past' | 'liked' | 'going';
}
//TODO events后端接口选择

const EventList = ({ searchParams, setSearchParams, searchTrigger, eventsType }: {searchParams: { date: string, channel: { id: number, name: string } }, setSearchParams: (params: { date: string, channel: { id: number, name: string } }) => void, searchTrigger?: number, eventsType: 'all' | 'past' | 'liked' | 'going'}) => {
    // 事件列表
    const [Activities, setActivities] = useState<any[]>();
    const activitiesCount = useMemo(() => Activities?.length, [Activities]);
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(false);
    const [isLoadingError, setIsLoadingError] = useState(false);
    const isInitialMount = useRef(true);
    const [ifSearchResult, setIfSearchResult] = useState(false);
    //设置两个loading
        // TODO: loadmore.isloading 不发请求，catch
    const loadMoreEvents = () => {
        // 如果选择的不是 ALL，说明已经加载全部，不需要加载更多
        if (searchParams?.channel?.id !== 0) {
            return;
        }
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
            const channels = searchParams?.channel?.id===0 ? '' : searchParams?.channel?.id?.toString() || '';
            const isAllChannel = searchParams?.channel?.id === 0;
            if(isAllChannel){
                setIfSearchResult(false);
            }else{
                setIfSearchResult(true);
            }
            // 如果选择的不是 ALL，就不限制 limit，显示全部
            const fetchOptions: any = {
                channels: channels,
            };
            // 只有选择 ALL 时才限制为 10 条，其他情况不传 limit 显示全部
            if (isAllChannel) {
                fetchOptions.limit = 10;
            }
            console.log('searchParams', searchParams);
            console.log('isAllChannel', isAllChannel);
            console.log('fetchOptions', fetchOptions);

            fetchEvents(fetchOptions).then((res) => {
                if (res.success && res.data?.events) {
                    console.log('res.data.events',res.data.hasMore);
                    // 转换数据格式，将 channel 对象转换为字符串
                    const transformedEvents = transformEventData(res.data.events);
                    setActivities(transformedEvents);
                    // 设置 hasMore 状态：如果不是 ALL，说明已经加载全部，hasMore 为 false
                    setHasMore(isAllChannel ? (res.data.hasMore || false) : false);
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
        // 首次挂载后，标记为非首次
        if (isInitialMount.current) {
            isInitialMount.current = false;
        }
    }, [eventsType, searchTrigger]);

    const handleRetryPress = () => {
        console.log('handleRetryPress');
    }



    return (
        <View>
            {isLoading ? (
                /* 1: 正在加载中 */
                <LoadingCard />

            ) : Activities && Activities.length > 0 ? (
                <View>

                {ifSearchResult ? <SearchResult setIfSearchResult={setIfSearchResult}  setSearchParams={setSearchParams} activitiesCount={activitiesCount as number} searchParams={searchParams} /> : null}
               
                {/* 2: 加载完成且有数据 */}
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
                </View>
            ) : (
                /* 3: 加载完成但没数据 */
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