import React, { useEffect, useState } from 'react';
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
        // 更新 pastEvents 中的点赞状态，同时检查是否需要添加到 likedEvents
        setPastEvents(prevPast => {
            const eventIndex = prevPast.findIndex(e => e.id === eventId);
            const event = prevPast.find(e => e.id === eventId);
            
            if (eventIndex !== -1) {
                const updated = prevPast.map(e =>
                    e.id === eventId
                        ? {
                            ...e,
                            isLiked,
                            likeCount: isLiked
                                ? e.likeCount + 1
                                : Math.max(0, e.likeCount - 1),
                        }
                        : e
                );
                
                // 如果点赞且事件存在，尝试添加到 likedEvents
                if (isLiked && event) {
                    setLikedEvents(prevLiked => {
                        const exists = prevLiked.find(e => e.id === eventId);
                        if (!exists) {
                            return [...prevLiked, { ...event, isLiked: true }];
                        }
                        return prevLiked;
                    });
                }
                
                return updated;
            }
            return prevPast;
        });

        // 更新 goingEvents 中的点赞状态，同时检查是否需要添加到 likedEvents
        setGoingEvents(prevGoing => {
            const eventIndex = prevGoing.findIndex(e => e.id === eventId);
            const event = prevGoing.find(e => e.id === eventId);
            
            if (eventIndex !== -1) {
                const updated = prevGoing.map(e =>
                    e.id === eventId
                        ? {
                            ...e,
                            isLiked,
                            likeCount: isLiked
                                ? e.likeCount + 1
                                : Math.max(0, e.likeCount - 1),
                        }
                        : e
                );
                
                // 如果点赞且事件存在，尝试添加到 likedEvents
                if (isLiked && event) {
                    setLikedEvents(prevLiked => {
                        const exists = prevLiked.find(e => e.id === eventId);
                        if (!exists) {
                            return [...prevLiked, { ...event, isLiked: true }];
                        }
                        return prevLiked;
                    });
                }
                
                return updated;
            }
            return prevGoing;
        });
        
        // 更新 likedEvents 列表
        if (isLiked) {
            // 如果点赞，更新 likedEvents 中已存在的事件状态
            setLikedEvents(prevLiked => {
                const eventIndex = prevLiked.findIndex(e => e.id === eventId);
                if (eventIndex !== -1) {
                    return prevLiked.map(e =>
                        e.id === eventId
                            ? {
                                ...e,
                                isLiked,
                                likeCount: isLiked
                                    ? e.likeCount + 1
                                    : Math.max(0, e.likeCount - 1),
                            }
                            : e
                    );
                }
                return prevLiked;
            });
        } else {
            // 如果取消点赞，从 likedEvents 中移除
            setLikedEvents(prev => prev.filter(e => e.id !== eventId));
        }
    };

    // 处理参与状态改变
    const handleGoingStatusChange = (eventId: string, isGoing: boolean) => {
        // 更新 pastEvents 中的参与状态，同时检查是否需要添加到 goingEvents
        setPastEvents(prevPast => {
            const eventIndex = prevPast.findIndex(e => e.id === eventId);
            const event = prevPast.find(e => e.id === eventId);
            
            if (eventIndex !== -1) {
                const updated = prevPast.map(e =>
                    e.id === eventId
                        ? {
                            ...e,
                            isGoing,
                            goingCount: isGoing
                                ? e.goingCount + 1
                                : Math.max(0, e.goingCount - 1),
                        }
                        : e
                );
                
                // 如果参与且事件存在，尝试添加到 goingEvents
                if (isGoing && event) {
                    setGoingEvents(prevGoing => {
                        const exists = prevGoing.find(e => e.id === eventId);
                        if (!exists) {
                            return [...prevGoing, { ...event, isGoing: true }];
                        }
                        return prevGoing;
                    });
                }
                
                return updated;
            }
            return prevPast;
        });

        // 更新 likedEvents 中的参与状态，同时检查是否需要添加到 goingEvents
        setLikedEvents(prevLiked => {
            const eventIndex = prevLiked.findIndex(e => e.id === eventId);
            const event = prevLiked.find(e => e.id === eventId);
            
            if (eventIndex !== -1) {
                const updated = prevLiked.map(e =>
                    e.id === eventId
                        ? {
                            ...e,
                            isGoing,
                            goingCount: isGoing
                                ? e.goingCount + 1
                                : Math.max(0, e.goingCount - 1),
                        }
                        : e
                );
                
                // 如果参与且事件存在，尝试添加到 goingEvents
                if (isGoing && event) {
                    setGoingEvents(prevGoing => {
                        const exists = prevGoing.find(e => e.id === eventId);
                        if (!exists) {
                            return [...prevGoing, { ...event, isGoing: true }];
                        }
                        return prevGoing;
                    });
                }
                
                return updated;
            }
            return prevLiked;
        });
        
        // 更新 goingEvents 列表
        if (isGoing) {
            // 如果参与，更新 goingEvents 中已存在的事件状态
            setGoingEvents(prevGoing => {
                const eventIndex = prevGoing.findIndex(e => e.id === eventId);
                if (eventIndex !== -1) {
                    return prevGoing.map(e =>
                        e.id === eventId
                            ? {
                                ...e,
                                isGoing,
                                goingCount: isGoing
                                    ? e.goingCount + 1
                                    : Math.max(0, e.goingCount - 1),
                            }
                            : e
                    );
                }
                return prevGoing;
            });
        } else {
            // 如果取消参与，从 goingEvents 中移除
            setGoingEvents(prev => prev.filter(e => e.id !== eventId));
        }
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