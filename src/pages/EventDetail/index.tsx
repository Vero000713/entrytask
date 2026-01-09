import { View, Text } from 'react-native';
import Header from '../../components/Header';
import { useRoute, } from '@react-navigation/native';
import { useEffect ,useState, useCallback} from 'react';
import { fetchEventDetail } from '../../services/eventDetail';
import { SafeAreaView } from 'react-native-safe-area-context';
import DetailHeader from './components/DetailHeader';
import { EventDetailHeader } from './components/DetailHeader';
import { secureUrl,formatRelativeTime } from '../../utils/formats';
import DetailTab from './components/DetailTab';
import { StyleSheet,ScrollView } from 'react-native';
import DetailView from './components/DetailView';
import { Divider } from '@rneui/themed';
import WhenWhere from './components/WhenWhere';
import { WhenWhereProps } from './components/WhenWhere';
import CommentsList from './components/CommentsList';
import RelativeUsers from './components/RelativeUsers';
import ActionBar from './components/ActionBar';
interface EventDetailData {
    id?:number;
    channel?:string;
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
    const route=useRoute();
    const {eventId}=route.params as {eventId:number};
    const [eventDetail,setEventDetail]=useState<EventDetailData | null>(null);
    const [eventDetailHeader,setEventDetailHeader]=useState<EventDetailHeader>();
    const [whenWhereData,setWhenWhereData]=useState<WhenWhereProps | null>(null);
    const [ifComment,setIfComment]=useState(false);
    const [replyUsername,setReplyUsername]=useState('');
    const [comment,setComment]=useState(`@${replyUsername} `);
    const [sendCommentSuccess,setSendCommentSuccess]=useState(false);
    const toggleComment = (isSendComment: boolean) => {
        if(comment!==''&& isSendComment){
            setSendCommentSuccess(true)
            console.log("commentsList需要更新!!")
        }
        setIfComment(!ifComment);
        setComment('');
        console.log('ifComment',ifComment);
    };

    const handleTabChange = (index: number) => {
        console.log('000000000000000')
        console.log('index11111',index);
    };

    const handleReplyPress = (username: string) => {
        setIfComment(true);
        setReplyUsername(username);
        setComment(`@${username} `);
        console.log('replyUsername',replyUsername);
    };

    useEffect(()=>{
        if(eventId){
            fetchEventDetail(eventId).then(res=>{
                
                if(res.success&&res.data){
                    setEventDetail(res.data.event);
                    setEventDetailHeader({
                
                        title:res.data.event.name,
                        channel:res.data.event.channel.name,
                        username:res.data.event.creator.username,
                        time:res.data.event.create_time,
                        avatar:secureUrl(res.data.event.creator.avatar),
                    });
                    setWhenWhereData({
                        begin_time:res.data.event.begin_time,
                        end_time:res.data.event.end_time,
                        location:res.data.event.location,
                        location_detail:res.data.event.location_detail,
                    });
                }
                
            }).catch(err=>{
                console.log(err);
            });
            
        }
      
    },[eventId]);

    return (
        <SafeAreaView style={styles.container}>
              <Header showHomeIcon={true} />
            <ScrollView  stickyHeaderIndices={[1]} >
          
             {/* 详情页标题部分 */}
             {eventDetailHeader?<DetailHeader eventDetailHeader={eventDetailHeader} />:null}
              <DetailTab onTabChange={handleTabChange} />
              {/* 图片列表和详情 */}
            {eventDetail?<DetailView images={eventDetail.images || []} description={eventDetail.description || ''} />:null}
            <Divider style={styles.divider} />
            {whenWhereData?<WhenWhere data={whenWhereData}/>:null}

            <RelativeUsers  eventId={eventDetail?.id as number}   />

            {/* 评论列表 */}
            <CommentsList eventId={eventDetail?.id as number} onReplyPress={handleReplyPress} sendCommentSuccess={sendCommentSuccess} setSendCommentSuccess={setSendCommentSuccess} />
            </ScrollView>
            <Text>{eventDetail?.me_likes?'true':'false'},{eventDetail?.me_going?'true':'false'}</Text>
            <ActionBar ifComment={ifComment}  eventId={eventDetail?.id as number}  
            me_likes={eventDetail?.me_likes as boolean} me_going={eventDetail?.me_going as boolean}
            comment={comment} setComment={setComment} onToggleComment={toggleComment}  />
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