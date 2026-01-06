import React, { useEffect, useState, useRef } from 'react';
import { SafeAreaView, StyleSheet, View, Text, Alert } from 'react-native';
import { TabView } from '@rneui/themed';
import Header from '../../components/Header';
import ProfileCard from './components/ProfileCard';
import ProfileTabs from './components/ProfileTabs';
import EventList from '../../components/EventList';
import { getUserInfo } from '../../services/user';
import { fetchUserEvents } from '../../services/me';
import { transformEventData } from '../../components/EventList';

const MePage = () => {
    const [index, setIndex] = useState(0);
    const [userInfo, setUserInfo] = useState<any>(null);
    const [likedEvents, setLikedEvents] = useState<any[]>([]);
    const [goingEvents, setGoingEvents] = useState<any[]>([]);
    const [pastEvents, setPastEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState<{ [key: number]: boolean }>({
        0: false,
        1: false,
        2: false,
    });

    // 使用 ref 来存储最新的列表，以便在回调中访问
    const likedEventsRef = useRef<any[]>([]);
    const goingEventsRef = useRef<any[]>([]);
    const pastEventsRef = useRef<any[]>([]);

    // 同步 ref 和 state
    useEffect(() => {
        likedEventsRef.current = likedEvents;
    }, [likedEvents]);

    useEffect(() => {
        goingEventsRef.current = goingEvents;
    }, [goingEvents]);

    useEffect(() => {
        pastEventsRef.current = pastEvents;
    }, [pastEvents]);

    // 获取用户信息
    useEffect(() => {
        getUserInfo().then(res => {
            if (res.success && res.data) {
                setUserInfo(res.data);
            }
        }).catch(error => {
            console.error('获取用户信息失败:', error);
        });
    }, []);

    // 根据 tab index 获取对应的事件列表（每次切换 tab 都重新请求）
    useEffect(() => {
        const loadEvents = async () => {
            // 防止重复请求：如果正在加载中，直接返回
            if (loading[index]) {
                return;
            }

            let type: 'liked' | 'going' | 'past';
            let setState: (data: any[]) => void;

            switch (index) {
                case 0: // Like
                    type = 'liked';
                    setState = setLikedEvents;
                    break;
                case 1: // Going
                    type = 'going';
                    setState = setGoingEvents;
                    break;
                case 2: // Past
                    type = 'past';
                    setState = setPastEvents;
                    break;
                default:
                    return;
            }

            try {
                setLoading(prev => ({ ...prev, [index]: true }));
                const result = await fetchUserEvents(type);
                if (result.success) {
                    // 如果成功，即使没有 events 也设置为空数组，不显示错误
                    if (result.data?.events) {
                        const transformedData = transformEventData(result.data.events);
                        setState(transformedData);
                    } else {
                        // 成功但没有 events，设置为空数组
                        setState([]);
                    }
                } else {
                    // 只在真正失败时显示错误
                    Alert.alert('错误', result.error || result.message || '获取事件列表失败');
                }
            } catch (error) {
                console.error('加载事件失败:', error);
                Alert.alert('错误', '网络请求异常');
            } finally {
                setLoading(prev => ({ ...prev, [index]: false }));
            }
        };

        loadEvents();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index]);

    // 处理事件更新回调
    const handleEventsUpdate = (updatedEvents: any[], tabIndex: number) => {
        switch (tabIndex) {
            case 0:
                setLikedEvents(updatedEvents);
                break;
            case 1:
                setGoingEvents(updatedEvents);
                break;
            case 2:
                setPastEvents(updatedEvents);
                break;
        }
    };

    // 处理点赞状态改变
    const handleLikeStatusChange = (eventId: string, isLiked: boolean) => {
        // 更新 likedEvents 列表
        if (isLiked) {
            // 如果点赞，需要将事件添加到 likedEvents（如果还没有）
            setLikedEvents(prev => {
                const exists = prev.find(e => e.id === eventId);
                if (!exists) {
                    // 从 ref 中获取最新的事件信息
                    const foundEvent = pastEventsRef.current.find(e => e.id === eventId) || 
                                      goingEventsRef.current.find(e => e.id === eventId);
                    if (foundEvent) {
                        return [...prev, { ...foundEvent, isLiked: true }];
                    }
                }
                return prev;
            });
        } else {
            // 如果取消点赞，从 likedEvents 中移除
            setLikedEvents(prev => prev.filter(e => e.id !== eventId));
        }

        // 更新 pastEvents 中的点赞状态
        setPastEvents(prev => {
            const eventIndex = prev.findIndex(e => e.id === eventId);
            if (eventIndex !== -1) {
                return prev.map(event =>
                    event.id === eventId
                        ? {
                            ...event,
                            isLiked,
                            likeCount: isLiked
                                ? event.likeCount + 1
                                : Math.max(0, event.likeCount - 1),
                        }
                        : event
                );
            }
            return prev;
        });

        // 更新 goingEvents 中的点赞状态
        setGoingEvents(prev => {
            const eventIndex = prev.findIndex(e => e.id === eventId);
            if (eventIndex !== -1) {
                return prev.map(event =>
                    event.id === eventId
                        ? {
                            ...event,
                            isLiked,
                            likeCount: isLiked
                                ? event.likeCount + 1
                                : Math.max(0, event.likeCount - 1),
                        }
                        : event
                );
            }
            return prev;
        });
    };

    // 处理参与状态改变
    const handleGoingStatusChange = (eventId: string, isGoing: boolean) => {
        // 更新 goingEvents 列表
        if (isGoing) {
            // 如果参与，需要将事件添加到 goingEvents（如果还没有）
            setGoingEvents(prev => {
                const exists = prev.find(e => e.id === eventId);
                if (!exists) {
                    // 从 ref 中获取最新的事件信息
                    const foundEvent = pastEventsRef.current.find(e => e.id === eventId) || 
                                      likedEventsRef.current.find(e => e.id === eventId);
                    if (foundEvent) {
                        return [...prev, { ...foundEvent, isGoing: true }];
                    }
                }
                return prev;
            });
        } else {
            // 如果取消参与，从 goingEvents 中移除
            setGoingEvents(prev => prev.filter(e => e.id !== eventId));
        }

        // 更新 pastEvents 中的参与状态
        setPastEvents(prev => {
            const eventIndex = prev.findIndex(e => e.id === eventId);
            if (eventIndex !== -1) {
                return prev.map(event =>
                    event.id === eventId
                        ? {
                            ...event,
                            isGoing,
                            goingCount: isGoing
                                ? event.goingCount + 1
                                : Math.max(0, event.goingCount - 1),
                        }
                        : event
                );
            }
            return prev;
        });

        // 更新 likedEvents 中的参与状态
        setLikedEvents(prev => {
            const eventIndex = prev.findIndex(e => e.id === eventId);
            if (eventIndex !== -1) {
                return prev.map(event =>
                    event.id === eventId
                        ? {
                            ...event,
                            isGoing,
                            goingCount: isGoing
                                ? event.goingCount + 1
                                : Math.max(0, event.goingCount - 1),
                        }
                        : event
                );
            }
            return prev;
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header showHomeIcon={true} />
            <ProfileCard 
                username={userInfo?.username || userInfo?.name}
                email={userInfo?.email}
                avatarUrl={userInfo?.avatar}
            />
            <ProfileTabs 
                index={index} 
                onChange={setIndex}
                likesCount={likedEvents.length}
                goingCount={goingEvents.length}
                pastCount={pastEvents.length}
            />
            <TabView value={index} onChange={setIndex} animationType="spring">
                <TabView.Item style={styles.tabViewItem}>
                    <EventList 
                        events={likedEvents} 
                        loading={loading[0]} 
                        onEventsUpdate={(updated) => handleEventsUpdate(updated, 0)}
                        isLikesTab={true}
                        onLikeStatusChange={handleLikeStatusChange}
                        onGoingStatusChange={handleGoingStatusChange}
                    />
                </TabView.Item>
                <TabView.Item style={styles.tabViewItem}>
                    <EventList 
                        events={goingEvents} 
                        loading={loading[1]} 
                        onEventsUpdate={(updated) => handleEventsUpdate(updated, 1)}
                        isGoingTab={true}
                        onLikeStatusChange={handleLikeStatusChange}
                        onGoingStatusChange={handleGoingStatusChange}
                    />
                </TabView.Item>
                <TabView.Item style={styles.tabViewItem}>
                    <EventList 
                        events={pastEvents} 
                        loading={loading[2]} 
                        onEventsUpdate={(updated) => handleEventsUpdate(updated, 2)}
                        onLikeStatusChange={handleLikeStatusChange}
                        onGoingStatusChange={handleGoingStatusChange}
                    />
                </TabView.Item>
            </TabView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    tabViewItem: {
        backgroundColor: 'white',
        width: '100%',
    },
});

export default MePage;