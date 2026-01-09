import { View, Text, StyleSheet, Image } from 'react-native';
import { formatRelativeTime } from '../../../utils/formats';

export interface EventDetailHeader {
    channel?:string;
    title?: string;
    username?: string;
    time?: string;
    avatar?: string;
}
const DetailHeader = ({eventDetailHeader}:{eventDetailHeader:EventDetailHeader}) => {
    console.log('eventDetailHeader', eventDetailHeader);
    return (
        <View style={styles.container}>
            <View style={styles.channelContainer}>
                <Text style={styles.channel}>{eventDetailHeader.channel}</Text>
            </View>
            <View>
              <Text style={styles.title}>{eventDetailHeader.title}</Text>
            </View>
            {/* 头像 名字 时间 */}
            <View style={styles.userInfo}>
              <View>
                <Image source={{ uri: eventDetailHeader.avatar }} style={styles.avatar} />
              </View>
              <View>
                <Text style={styles.username}>{eventDetailHeader.username}</Text>
                <Text style={styles.time}>{`Published ${formatRelativeTime(eventDetailHeader.time as string)} ago`}</Text>
              </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: 'white',
        marginBottom:10,
    },
    channelContainer:{
      borderColor: '#D3C1E5',
      borderWidth:1,
      padding:5,
      paddingLeft:10,
      paddingRight:10,
      borderRadius:12,
      alignSelf: 'flex-start',
    },
    channel: {
        fontSize: 12,
        fontWeight: '400',
        color: '#8560A9',
    },
    userInfo:{
      display: 'flex',
      flexDirection: 'row',
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom:24,
        marginTop:12,
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: 18,
      marginRight: 10,
  },
  username: {
    fontSize: 14,
    fontWeight: '400',
    color: '#67616D',
    marginBottom: 4,
  },
  time: {
    fontSize: 12,
    color: '#BABABA',
  },
});

export default DetailHeader;