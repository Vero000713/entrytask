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
    const [sendCommentSuccess, setSendCommentSuccess] = useState(false);
    const [me_likes, setMeLikes] = useState(false);
    const [me_going, setMeGoing] = useState(false);
    const scrollViewRef = useRef<ScrollView>(null);
    const detailSectionRef = useRef<View>(null);     // 详情部分
    const usersSectionRef = useRef<View>(null);      // 相关用户部分
    const commentsSectionRef = useRef<View>(null);   // 评论部分
    const toggleComment = (isSendComment: boolean) => {
        if (comment !== '' && isSendComment) {
            setSendCommentSuccess(true)

        }
        setIfComment(!ifComment);
        setComment('');

    };


    const handleReplyPress = (username: string) => {
        setIfComment(true);
        setReplyUsername(username);
        setComment(`@${username} `);

    };

    const [sectionOffsets, setSectionOffsets] = useState({
        detail: 0,
        users: 0,
        comments: 0
    });

    // 点击tab 滚动到指定位置
    const handleTabChange = (index: number) => {
        const offsets = [sectionOffsets.detail, sectionOffsets.users, sectionOffsets.comments];
        const yPosition = offsets[index];
        
        if (scrollViewRef.current && yPosition !== undefined) {
            console.log(`滚动到位置: ${yPosition}`);
            scrollViewRef.current.scrollTo({
                y: yPosition -50 ,
                animated: true
            });
        }
    };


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
            <ScrollView stickyHeaderIndices={[1]} ref={scrollViewRef} >

                {/* 详情页标题部分 */}
                {eventDetailHeader ? <DetailHeader eventDetailHeader={eventDetailHeader} /> : null}
                <DetailTab onTabChange={handleTabChange} />



                {/* 图片列表和详情 */}
                <View   ref={detailSectionRef}
    onLayout={(event) => {
        // 直接获取相对于父组件（ScrollView）的位置
        const y = event.nativeEvent.layout.y;
        console.log('详情位置:', y);
        setSectionOffsets(prev => ({ ...prev, detail: y }));
    }}>

                    {eventDetail ? <DetailView images={eventDetail.images || []} description={eventDetail.description || ''} /> : null}
                    <Divider style={styles.divider} />
                    {whenWhereData ? <WhenWhere data={whenWhereData} /> : null}
                </View>
                {/* 相关用户 */}
                <View   ref={usersSectionRef}
    onLayout={(event) => {
        const y = event.nativeEvent.layout.y;
        console.log('用户位置:', y);
        setSectionOffsets(prev => ({ ...prev, users: y }));
    }}>
                    <RelativeUsers eventId={eventDetail?.id as number} />
                </View>

                {/* 评论列表 */}
                <View  ref={commentsSectionRef}
    onLayout={(event) => {
        const y = event.nativeEvent.layout.y;
        console.log('评论位置:', y);
        setSectionOffsets(prev => ({ ...prev, comments: y }));
    }}>
                    <CommentsList eventId={eventDetail?.id as number} onReplyPress={handleReplyPress} sendCommentSuccess={sendCommentSuccess} setSendCommentSuccess={setSendCommentSuccess} />
                </View>
            </ScrollView>

            <ActionBar ifComment={ifComment} eventId={eventDetail?.id as number}
                me_likes={me_likes} me_going={me_going}
                setMeLikes={setMeLikes} setMeGoing={setMeGoing}
                comment={comment} setComment={setComment} onToggleComment={toggleComment} />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAF9FC',
    },
    divider: {
        marginVertical: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#E8E8E8',
        width: '95%',
        alignSelf: 'center',
    },

});

export default EventDetail;