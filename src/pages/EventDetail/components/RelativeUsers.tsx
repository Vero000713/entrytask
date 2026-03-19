import { View, Text, Image, StyleSheet,Dimensions } from 'react-native';
import { fetchEventParticipants, fetchEventLikes } from '../../../services/eventDetail';
import { useEffect, useState ,forwardRef,useImperativeHandle} from 'react';
import { secureUrl } from '../../../utils/formats';
import { Divider } from '@rneui/themed';
export interface RelativeUsersRef {
    refreshUsers: () => void;
}
interface RelativeUsersProps {
    eventId: number;
}


const RelativeUsers = forwardRef<RelativeUsersRef, RelativeUsersProps>(({ eventId }, ref) => {
    const [goingUsersAvatars, setGoingUsersAvatars] = useState<any[]>([]);
    const [likedUsersAvatars, setLikedUsersAvatars] = useState<any[]>([]);
    const [containerWidth, setContainerWidth] = useState(0);
    const [avatarNums, setAvatarNums] = useState(0);
    const handleLayout = (event :any) => {
        const { width } = event.nativeEvent.layout;
        setContainerWidth(width);
        setAvatarNums(Math.floor(width / 45));
        console.log('容器宽度:', width,avatarNums);
    };
    //TODO 完善这个显示，展开
    
    const refreshUsers = () => {
        fetchEventParticipants(eventId).then(res => {
            setGoingUsersAvatars(res.data.users.map((user: any) => secureUrl(user.avatar)));
        }).catch(err => {
            console.log(err);
        });
        fetchEventLikes(eventId).then(res => {
            setLikedUsersAvatars(res.data.users.map((user: any) => secureUrl(user.avatar)));
        }).catch(err => {
            console.log(err);
        });
    }



    useEffect(() => {   
        refreshUsers();
        
    }, [eventId]);

    useImperativeHandle(ref, () => ({
        refreshUsers
    }), [eventId]);
    
    return (
        
        <View style={styles.container}>
            {/* 参加活动的人 */}
            <View style={styles.userContainer}>
                <View style={styles.userTextContainer}>
                    <Image source={require('../../../assets/icons/check.png')} style={styles.smallIcon} />
                    <Text style={styles.smallText}>{goingUsersAvatars.length} going</Text>
                </View>
                <View style={styles.userAvatarsContainer}>
                    {goingUsersAvatars.slice(0, avatarNums).map((avator, index) => {
                        return (
                            <Image key={index} source={{ uri: avator }} style={styles.userAvatar} />
                        )
                    })}
                </View>
            </View>
            <Divider style={styles.divider} />
            {/* 喜欢活动的人 */}
            <View style={styles.userContainer}  >
                <View style={styles.userTextContainer}
                >
                    <Image source={require('../../../assets/icons/heart.png')} style={styles.smallIcon} />
                    <Text style={styles.smallText}>{likedUsersAvatars.length} likes</Text>
                </View>
                <View style={styles.userAvatarsContainer}
                 onLayout={handleLayout}
               >
                    {likedUsersAvatars.slice(0, avatarNums).map((avator,index)=>{
                        return (
                            <Image key={index} source={{ uri: avator }} style={styles.userAvatar} />
                        )
                    })}
                </View>
            </View>
        </View>
    )
});

const styles = StyleSheet.create({
    container: {
        borderBottomWidth: 1,
        borderBottomColor: '#E8E8E8',
        borderTopWidth: 1,
        borderTopColor: '#E8E8E8',
    },
    divider: {
        borderBottomWidth: 1,
        borderBottomColor: '#E8E8E8',
        width: '95%',
        alignSelf: 'center',
    },
    userContainer: {
        padding: 16,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
      
    },
    userTextContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        width:80,
    },
    smallIcon: {
        width: 12,
        height: 12,

    },
    smallText: {
        fontSize: 12,
        fontWeight: '400',
        color: '#67616D',
        marginLeft: 5,
    },
    userAvatarsContainer: {
        width: '100%',
        marginLeft: 17,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    
    },
    userAvatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        marginRight:7,
    }

});

export default RelativeUsers;