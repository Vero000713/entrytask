import { View, Text, StyleSheet, Image } from "react-native"
import { Divider } from "@rneui/themed"
import { formatDateTime } from "../../../utils/formats";
import { getAmPm } from "../../../utils/formats";

export interface WhenWhereProps {
    begin_time?: string;
    end_time?: string;
    location?: string;
    location_detail?: string;
}


const WhenWhere = ({ data }: { data: WhenWhereProps }) => {
    return (
        <View style={styles.container}>
            <View style={styles.whenContainer}>
                <Text style={styles.whenTitle}>When</Text>
                <View style={styles.timeContainer}>
                    <View style={styles.beginTimeContainer}>
                        {/* 日期 */}
                        <View style={styles.dateContainer}>
                        <Image source={require('../../../assets/icons/rightArrow.png')} style={styles.timeIcon} />
                        <Text style={styles.date}>{formatDateTime(data.begin_time || '').split(' ').slice(0, 3).join(' ')}</Text>
                        </View>
                        {/* 时间 */}
                        <Text style={styles.time}>
                            {formatDateTime(data.begin_time || '').split(' ').slice(3).join(' ')}
                           <Text style={styles.amPm}>{getAmPm(data.begin_time || '')}</Text>
                        </Text>
                    </View>
                    <View style={styles.endTimeContainer}>
                        {/* 日期 */}
                        <View style={styles.dateContainer}>
                        <Image source={require('../../../assets/icons/leftArrow.png')} style={styles.timeIcon} />
                        <Text style={styles.date}>{formatDateTime(data.end_time || '').split(' ').slice(0, 3).join(' ')}</Text>
                        </View>
                        {/* 时间 */}
                        <Text style={styles.time}>{formatDateTime(data.end_time || '').split(' ').slice(3).join(' ')}
                            <Text style={styles.amPm}>{getAmPm(data.end_time || '')}</Text>
                        </Text>
                    </View>

                </View>
            </View>
            <Divider style={styles.divider} />
            <View style={styles.whereContainer}>
                <Text style={styles.whereTitle}>Where</Text>
                <Text style={styles.location}>{data.location}</Text>
                <Text style={styles.location_detail}>{data.location_detail}</Text>
                <Image source={require('../../../assets/images/map.png')} style={styles.map} />

            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 10,
    },
    whenContainer: {


        padding: 10,
        paddingVertical: 16,

    },
    whereContainer: {
        padding: 10,
        paddingVertical: 16,
    },
    timeContainer: {
        display: 'flex',
        flexDirection: 'row',
    
    },
    whenTitle: {
        paddingHorizontal: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#8560A9',
        fontSize: 16,
        fontWeight: '600',
        color: '#8560A9',
        marginBottom: 16,
    },
    beginTimeContainer: {
        flex: 1,
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: '#E8E8E8',
    },
    endTimeContainer: {
        flex: 1,
        alignItems: 'center',
    },
    amPm: {
        fontSize: 12,
        fontWeight: '400',
        color: '#AECB4F',
    },
    dateContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    date: {
        fontSize: 16,
        fontWeight: '400',
        color: '#67616D',
       
    },

    time: {
        lineHeight: 40,
        fontSize: 32,
        fontWeight: '400',
        color: '#AECB4F',
    },
    timeIcon: {
        width: 16,
        height: 14,
        marginRight: 5,
    },
    whereTitle: {
        borderLeftWidth: 4,
        borderLeftColor: '#8560A9',
        paddingHorizontal: 10,
        fontSize: 16,
        fontWeight: '600',
        color: '#8560A9',
        marginBottom: 10,

    },
    divider: {
        marginVertical: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#E8E8E8',
        width: '95%',
        alignSelf: 'center',
    },
    location: {
        fontSize: 14,
        fontWeight: '600',
        color: '#67616D',
    },
    location_detail: {
        fontSize: 12,
        fontWeight: '400',
        color: '#67616D',
        marginBottom: 10,
    },
    map: {
        height: 88,
        width: "100%",
        borderRadius: 10,
    }
});
export default WhenWhere;