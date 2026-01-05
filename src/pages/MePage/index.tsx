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
                if (result.success && result.data?.events) {
                    const transformedData = transformEventData(result.data.events);
                    setState(transformedData);
                } else {
                    Alert.alert('错误', result.message || '获取事件列表失败');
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
                    />
                </TabView.Item>
                <TabView.Item style={styles.tabViewItem}>
                    <EventList 
                        events={goingEvents} 
                        loading={loading[1]} 
                        onEventsUpdate={(updated) => handleEventsUpdate(updated, 1)}
                        isGoingTab={true}
                    />
                </TabView.Item>
                <TabView.Item style={styles.tabViewItem}>
                    <EventList 
                        events={pastEvents} 
                        loading={loading[2]} 
                        onEventsUpdate={(updated) => handleEventsUpdate(updated, 2)}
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