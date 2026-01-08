import { View, Text, StyleSheet, Image } from "react-native"
import { Divider } from "@rneui/themed"
import { formatDateTime } from "../../../utils/formats";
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
                        <Text style={styles.date}>{formatDateTime(data.begin_time || '').split(' ').slice(0, 3).join(' ')}</Text>
                        {/* 时间 */}
                        <Text style={styles.time}>{formatDateTime(data.begin_time || '').split(' ').slice(3).join(' ')}</Text>
                    </View>
                    <View style={styles.endTimeContainer}>
                        {/* 日期 */}
                        <Text style={styles.date}>{formatDateTime(data.end_time || '').split(' ').slice(0, 3).join(' ')}</Text>
                        {/* 时间 */}
                        <Text style={styles.time}>{formatDateTime(data.end_time || '').split(' ').slice(3).join(' ')}</Text>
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
    whereContainer: {

        paddingHorizontal: 10,
    },

    date: {
        fontSize: 16,
        fontWeight: '400',
        color: '#67616D',
    },

    time: {
        fontSize: 32,
        fontWeight: '400',
        color: '#AECB4F',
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