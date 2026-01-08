import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Divider } from '@rneui/themed';
import storage from '../utils/storage';
import { formatDateTime } from '../utils/formats';
import { RootStackParamList } from '../navigation';
import { joinEvent, leaveEvent, unlikeEvent, likeEvent } from '../services/eventList';
import { useState } from 'react';
interface EventCardProps {
    item: {
        id: string,
    title: string,
    username: string,
    userAvatar?: string,
    channel: string,
    beginTime: string,
    endTime: string,
    description: string,
    images: string,
    likes_count: number,
    goings_count: number,
    me_likes: boolean,
    me_going: boolean},

}



const EventCard = ({item}:EventCardProps) => {
    const [me_likes, setMeLikes] = useState(item.me_likes);
    const [me_going, setMeGoing] = useState(item.me_going);

    const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
    const onCardPress=()=>{
      navigation.navigate('EventDetail', { eventId: item.id });
    }
   
    // 参与事件
    const onGoingPress=()=>{
        if(me_going){
            leaveEvent(item.id).then((res)=>{
                setMeGoing(false);
                console.log('leaveEvent success',res);
            }).catch((err)=>{
                console.log('leaveEvent error',err);
            })
        }else{
            joinEvent(item.id).then((res)=>{
                setMeGoing(true);
                console.log('joinEvent success',res);
            }).catch((err)=>{
                console.log('joinEvent error',err);
            })
        }
    }



    // 点赞事件
    const onLikePress=()=>{
       
        if(me_likes){
            unlikeEvent(item.id).then((res)=>{
                setMeLikes(false);
                console.log('unlikeEvent success',res);
            }).catch((err)=>{
                console.log('unlikeEvent error',err);
            })
        }else{
            likeEvent(item.id).then((res)=>{
                setMeLikes(true);
                console.log('likeEvent success',res);
            }).catch((err)=>{
                console.log('likeEvent error',err);
            })
        }
    }




    return (
        <TouchableOpacity style={styles.cardContainer} onPress={onCardPress}>
            {/* 用户信息 & 频道信息 */}
            <View style={styles.cardHeader}>

                <View style={styles.userInfo}>
                    <Image style={styles.avatar} source={{ uri: item.userAvatar || '' }}></Image>
                    <Text style={styles.username}>{item.username}</Text>
                </View>

                <View style={styles.channel}>
                    <Text style={styles.channelText}>{item.channel}</Text>
                </View>
            </View>
            <View style={styles.cardContentContainer}>

                <View style={styles.cardContentLeft}>

                    {/* 活动标题 */}
                    <View >
                        <Text style={styles.cardTitle}>{item.title}</Text>
                    </View>
                    {/* 活动时间 */}
                    <View style={styles.cardTimeContainer}>
                        <Image source={require('../assets/icons/time.png')} style={styles.timeIcon}></Image>
                        <Text style={styles.cardTime}>{formatDateTime(item.beginTime)}-{formatDateTime(item.endTime)}</Text>
                    </View>


                    {/* 活动描述 */}
                    <View style={styles.cardDescription}>
                        <Text style={styles.cardDescriptionText}
                        numberOfLines={4}
                        ellipsizeMode="tail"
                        >{item.description}</Text>

                    </View>
                    <View style={styles.cardAction}>

                        <TouchableOpacity style={styles.actionButton}
                        onPress={onGoingPress}>
                            <Image source={me_going? require('../assets/icons/fill_check.png') : require('../assets/icons/check.png')} style={styles.actionIcon}></Image>
                            <Text style={me_going? styles.actionTextActive : styles.actionText}>
                                {me_going? 'I am going!' : `${item.goings_count} Going`}
                            </Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}
                        onPress={onLikePress}>
                            <Image source={me_likes ? require('../assets/icons/fill_heart.png') : require('../assets/icons/heart.png')} style={styles.actionIcon}></Image>
                            <Text style={me_likes? styles.actionTextActive : styles.actionText}>
                                {me_likes? 'I like it' : `${item.likes_count} Likes`}
                            </Text>
                        </TouchableOpacity>

                    </View>
                </View>
                {/* 活动图片   */}
                {item.images && item.images.length > 0 && (
                    <View style={styles.cardContentRight}>
                        <Image source={{ uri: item.images[0] }} style={styles.eventImage} alt="event image"></Image>
                    </View>)}
            </View>
          <Divider style={styles.divider} />

        </TouchableOpacity>
    )

}

const styles = StyleSheet.create({
    cardContainer: {
        padding: 18,
        paddingBottom: 0,

    },
    divider: {
        marginVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#E8E8E8",
        marginBottom:0,
    },
    userInfo: {
        display: 'flex',
        flexDirection: 'row',
    },
    username: {
        color: "#67616D",
        fontWeight: '600',
    },
    avatar: {
        width: 20,
        height: 20,
        borderRadius: 10,
        marginRight: 10,

    },
    channel: {
        color: "#8560A9",
        fontSize: 12,
        borderColor: "#D3C1E5",
        borderRadius: 10,
        alignItems:'center',
        borderWidth: 1,
        height:20,
        paddingHorizontal:10,
     

    },
    channelText: {
        fontSize: 12,
        lineHeight:20,
        color: "#8560A9",
        
    },
    cardHeader: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '400',
        color: "#453257",
        marginBottom: 10,
    },
    cardTimeContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    titleImageContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 10
    },
    timeIcon: {
        width: 12,
        height: 12,
        marginRight: 5,
    },
    cardTime: {
        color: '#8560A9',
        fontSize: 12,
    },
    cardContentLeft: {
        flex: 1,
    },
    cardContentRight: {
        width: 64,
        height: 64,
    },
    eventImage: {
        width: 64,
        height: 64,

    },
    cardContentContainer: {
        marginTop: 12,
        display: 'flex',
        flexDirection: 'row',

    },
    cardDescription: {
        marginTop: 12,
      
    },
    cardDescriptionText: {
        fontSize: 14,
        color: "#67616D"
    },
    cardAction: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,

    },
    actionButton: {
        display: 'flex',
        flexDirection: "row",
        marginRight: 30,
        alignItems: 'center',
    },
    actionIcon: {
        width: 12,
        height: 12,
        marginRight: 5,
    },
    actionTextActive: {
        fontSize: 12,
        color: "black",
    },
    actionText: {
        fontSize: 12,
        color: "#AC8EC9",
    },

});

export default EventCard;


