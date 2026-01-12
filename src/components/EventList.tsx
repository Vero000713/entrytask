import { View, Text, StyleSheet, ScrollView } from 'react-native';
import EventCard from './EventCard';
import { secureUrl, transformEventData } from '../utils/formats';
import { joinEvent, fetchEvents, leaveEvent, unlikeEvent, likeEvent } from '../services/eventList';
import { useEffect, useState, useMemo, useRef, forwardRef, useImperativeHandle } from 'react';
import { FlatList } from 'react-native';
import ErrorCard from './ErrorCard';
import LoadingCard from './LoadingCard';
import SearchResult from '../pages/EventList/components/searchResult';
import storage from '../utils/storage';
interface EventListProps {

    eventsType: 'all' | 'past' | 'liked' | 'going';
    searchParams: { date: string, channel: { id: number, name: string } };
    setSearchParams: (params: { date: string, channel: { id: number, name: string } }) => void;

}
export interface EventListRef {
    fetchEventsData: (offset?: number, params?: { date: string, channel: { id: number, name: string } }) => void;
}
//TODO events后端接口选择
//TODO useImperativeHandle

const EventList = forwardRef<EventListRef, EventListProps>(({ searchParams, setSearchParams, eventsType }, ref) => {
    // 事件列表
    const [Activities, setActivities] = useState<any[]>();
    const activitiesCount = useMemo(() => Activities?.length, [Activities]);
    // eventList初次加载
    const [isLoading, setIsLoading] = useState(false);
    const [hasMore, setHasMore] = useState(false);
    const [isLoadingError, setIsLoadingError] = useState(false);
    const [ifSearchResult, setIfSearchResult] = useState(false);
    const [loadMoreLoading, setLoadMoreLoading] = useState(false);

    // 更新事件列表函数
    const fetchEventsData = (offset?: number, params?: { date: string, channel: { id: number, name: string } }) => {
        console.log('fetchEventsData called', { offset, params, loadMoreLoading });
        //如果正在加载更多，直接返回，避免重复请求（但清除搜索时应该允许执行）
        if (loadMoreLoading) {
            console.log('fetchEventsData: blocked by loadMoreLoading');
            return;
        }

        // 使用传入的 params 或默认使用 searchParams prop
        const currentParams = params || searchParams;

        // 如果在搜索后去加载更多，直接返回，因为搜索后会显示所有搜索结果
        if (offset !== undefined && offset > 0 && currentParams?.channel?.id !== 0) {
            return;
        }

        // 初始加载时显示 loading
        if (offset === undefined || offset === 0) {
            //表明是初次加载刷新，设置isloading为true
            setIsLoading(true);
        }
        else {
            //表明是下拉刷新，设置loadMoreLoading为true
            setLoadMoreLoading(true);
        }

        if (eventsType === 'all') {
            console.log('searchParams111111', currentParams);
            const channels = currentParams?.channel?.id === 0 ? '' : currentParams?.channel?.id?.toString() || '';
            const isAllChannel = currentParams?.channel?.id === 0;

            // 设置搜索结果显示状态
            if (offset === undefined || offset === 0) {
                if (isAllChannel) {
                    setIfSearchResult(false);
                } else {
                    setIfSearchResult(true);
                }
            }

            // 构建请求参数
            const fetchOptions: any = {
                channels: channels,
            };

            // 只有选择 ALL 时才限制为 10 条，其他情况不传 limit 显示全部
            if (isAllChannel) {
                fetchOptions.limit = 10;
                //只有loadMore会传入offset的属性
                if (offset !== undefined && offset > 0) {
                    fetchOptions.offset = offset;
                }
            }


            fetchEvents(fetchOptions).then((res) => {
                if (res.success && res.data?.events) {
                    console.log('res.data.events', res.data.hasMore);
                    const transformedEvents = transformEventData(res.data.events);

                    // 如果是加载更多，追加数据；否则替换数据
                    if (offset !== undefined && offset > 0) {
                        setActivities([...(Activities || []), ...(transformedEvents || [])]);
                    } else {
                        setActivities(transformedEvents);
                        // 设置 hasMore 状态：如果不是 ALL，说明已经加载全部，hasMore 为 false
                        setHasMore(isAllChannel ? (res.data.hasMore || false) : false);
                        
                        
                        // 首次加载时，存储数据到 AsyncStorage
                        if (isAllChannel && (offset === undefined || offset === 0)) {
                            storage.setEventList(transformedEvents).then(() => {
                                console.log('Event list saved to AsyncStorage');
                            }).catch((err) => {
                                console.error('Failed to save event list to AsyncStorage:', err);
                            });
                        }
                    }

                    setIsLoading(false);
                    setLoadMoreLoading(false);
                }
            }).catch((err) => {

                setIsLoadingError(true);

            }).finally(() => {

                setIsLoading(false);
                setLoadMoreLoading(false);

            });
        }
    };


    // 将 refreshEvents 方法暴露给父组件
    useImperativeHandle(ref, () => ({
        fetchEventsData: fetchEventsData
    }), [eventsType, searchParams]);
    // 加载更多事件
    const loadMoreEvents = () => {
        fetchEventsData(Activities?.length || 0);
    };

    // 根据事件类型请求事件列表
    useEffect(() => {
        // 首次加载时，先从 AsyncStorage 读取数据
        const loadEventsFromStorage = async () => {
            if (eventsType === 'all') {
                try {
                    const cachedEvents = await storage.getEventList();
                    if (cachedEvents && cachedEvents.length > 0) {
                        console.log('Loaded events from AsyncStorage:', cachedEvents.length);
                        setActivities(cachedEvents);
                        setIfSearchResult(false);
                        setIsLoading(false);
                        // 仍然在后台请求最新数据
                        fetchEventsData();
                        return;
                    }
                } catch (error) {
                    console.error('Failed to load events from AsyncStorage:', error);
                }
            }
            // 如果没有缓存数据，直接请求
            fetchEventsData();
        };

        loadEventsFromStorage();
    }, [eventsType]);

    const handleRetryPress = () => {
        console.log('handleRetryPress');
    }



    return (
        <View>
            {ifSearchResult ? <SearchResult fetchEventsData={fetchEventsData} setIfSearchResult={setIfSearchResult} setSearchParams={setSearchParams} activitiesCount={activitiesCount as number} searchParams={searchParams} /> : null}
            {isLoading ? (
                /* 1: 正在加载中 */
                <LoadingCard />

            ) : Activities && Activities.length > 0 ? (
                <View>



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

});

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