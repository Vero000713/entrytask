import { View, Text } from 'react-native';
import Header from '../../components/Header';
import { useRoute, } from '@react-navigation/native';
import { useEffect, useState, useCallback, useRef } from 'react';
import { fetchEventDetail } from '../../services/eventDetail';
import { SafeAreaView } from 'react-native-safe-area-context';
import DetailHeader from './components/DetailHeader';
import { EventDetailHeader } from './components/DetailHeader';
import { secureUrl, formatRelativeTime } from '../../utils/formats';
import DetailTab from './components/DetailTab';
import { StyleSheet, ScrollView } from 'react-native';
import DetailView from './components/DetailView';
import { Divider } from '@rneui/themed';
import WhenWhere from './components/WhenWhere';
import { WhenWhereProps } from './components/WhenWhere';
import CommentsList from './components/CommentsList';
import RelativeUsers from './components/RelativeUsers';
import ActionBar from './components/ActionBar';
import { CommentsListRef } from './components/CommentsList';
import { RelativeUsersRef } from './components/RelativeUsers';
interface EventDetailData {
    id?: number;
    channel?: string;
    title?: string;
    username?: string;
    time?: string;
    avatar?: string;
    images?: string[];
    description?: string;
    me_likes?: boolean;
    me_going?: boolean;
}

const EventDetail = () => {
    const route = useRoute();
    const { eventId } = route.params as { eventId: number };
    const [eventDetail, setEventDetail] = useState<EventDetailData | null>(null);
    const [eventDetailHeader, setEventDetailHeader] = useState<EventDetailHeader>();
    const [whenWhereData, setWhenWhereData] = useState<WhenWhereProps | null>(null);
    const [ifComment, setIfComment] = useState(false);
    const [replyUsername, setReplyUsername] = useState('');
    const [comment, setComment] = useState(`@${replyUsername} `);
    const [me_likes, setMeLikes] = useState(false);
    const [me_going, setMeGoing] = useState(false);
    const scrollViewRef = useRef<ScrollView>(null);
    const detailSectionRef = useRef<View>(null);     // 详情部分
    const usersSectionRef = useRef<View>(null);      // 相关用户部分
    const commentsSectionRef = useRef<View>(null);   // 评论部分
    const [activeTab, setActiveTab] = useState(0); // 当前激活的tab
    const commentsListRef = useRef<CommentsListRef>(null);
    const relativeUsersRef = useRef<RelativeUsersRef>(null);

    const toggleComment = (isSendComment: boolean) => {
        //如果是发送评论，刷新评论列表
        if (comment !== '' && isSendComment) {
            commentsListRef.current?.refreshComments();
        }
        //关闭评论框，清空评论内容
        setIfComment(!ifComment);
        setComment('');

    };


    const handleReplyPress = (username: string) => {
        setReplyUsername(username);
        setComment(`@${username} `);
        setIfComment(true);
      

    };

    // 获取各个section的offset
    const [sectionOffsets, setSectionOffsets] = useState({
        detail: 0,
        users: 0,
        comments: 0
    });

    // 创建layout handler
    const createLayoutHandler = (section: 'detail' | 'users' | 'comments') => {
        return (event: any) => {
            const y = event.nativeEvent?.layout?.y || 0;
            setSectionOffsets(prev => ({ ...prev, [section]: y }));

        };
    };


    // 点击tab 滚动到指定位置
    const handleTabChange = (index: number) => {
        const offsets = [sectionOffsets.detail, sectionOffsets.users, sectionOffsets.comments];
        const yPosition = offsets[index];

        if (scrollViewRef.current && yPosition !== undefined) {
            scrollViewRef.current.scrollTo({
                y: yPosition - 50,
                animated: true
            });
        }
    };

    const onRefreshUsers = () => {
        relativeUsersRef.current?.refreshUsers();
    }
// 监听滚动时间，滑动的时候，tab栏也要跟着变化
 const handleScroll = (event: any) => {
    //获取滚动位置
    const y = event.nativeEvent?.contentOffset?.y || 0;
    if(y > sectionOffsets.detail && y < sectionOffsets.users){
        setActiveTab(0);
    }else if(y > sectionOffsets.users && y < sectionOffsets.comments){
        setActiveTab(1);

    }else if(y > sectionOffsets.comments){
        setActiveTab(2);
    }
 }


    useEffect(() => {
        if (eventId) {
            fetchEventDetail(eventId).then(res => {

                if (res.success && res.data) {
                    setEventDetail(res.data.event);
                    console.log('res.data.event', res.data.event);
                    setMeLikes(res.data.event.me_likes);
                    setMeGoing(res.data.event.me_going);
                    setEventDetailHeader({

                        title: res.data.event.name,
                        channel: res.data.event.channel.name,
                        username: res.data.event.creator.username,
                        time: res.data.event.create_time,
                        avatar: secureUrl(res.data.event.creator.avatar),
                    });
                    setWhenWhereData({
                        begin_time: res.data.event.begin_time,
                        end_time: res.data.event.end_time,
                        location: res.data.event.location,
                        location_detail: res.data.event.location_detail,
                    });
                }

            }).catch(err => {
                console.log(err);
            });

        }

    }, [eventId]);

    return (
        <SafeAreaView style={styles.container}>
            <Header showHomeIcon={true} />
            <ScrollView stickyHeaderIndices={[1]} ref={scrollViewRef} contentContainerStyle={styles.scrollViewContent} 
             onScroll={handleScroll} scrollEventThrottle={32}>
             {/* 添加节流，防止滚动过于频繁 */}

                {/* 详情页标题部分 */}

                {eventDetailHeader ? <DetailHeader eventDetailHeader={eventDetailHeader} /> : null}
                <DetailTab onTabChange={handleTabChange} activeTab={activeTab} setActiveTab={setActiveTab} />



                {/* 图片列表和详情 */}
                <View ref={detailSectionRef}
                   onLayout={createLayoutHandler('detail')}>

                    {eventDetail ? <DetailView images={eventDetail.images || []} description={eventDetail.description || ''} /> : null}
                    <Divider style={styles.divider} />
                    {whenWhereData ? <WhenWhere data={whenWhereData} /> : null}
                </View>
                {/* 相关用户 */}
                <View ref={usersSectionRef}
                    onLayout={createLayoutHandler('users')}>
                    <RelativeUsers ref={relativeUsersRef} eventId={eventDetail?.id as number} />
                </View>

                {/* 评论列表 */}
                <View ref={commentsSectionRef}
                    onLayout={createLayoutHandler('comments')}>
                    <CommentsList ref={commentsListRef} eventId={eventDetail?.id as number} onReplyPress={handleReplyPress}  />
                </View>
            </ScrollView>

            <ActionBar ifComment={ifComment} eventId={eventDetail?.id as number}
                me_likes={me_likes} me_going={me_going}
                setMeLikes={setMeLikes} setMeGoing={setMeGoing}
                comment={comment} setComment={setComment} onToggleComment={toggleComment} onRefreshUsers={onRefreshUsers} />
        </SafeAreaView>
    )
}



const styles = StyleSheet.create({

    container: {
        backgroundColor: '#FAF9FC',
    },
    divider: {
        marginVertical: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#E8E8E8',
        width: '95%',
        alignSelf: 'center',
    },
    scrollViewContent: {
        paddingBottom: 50, // ActionBar 高度(56) + 底部间距(5) + 额外空间(50) = 111，取 106 确保有足够空间
    },

});

export default EventDetail;