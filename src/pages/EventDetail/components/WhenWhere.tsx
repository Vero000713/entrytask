import { View,Text,StyleSheet } from "react-native"
import {Divider} from "@rneui/themed"
export interface WhenWhereProps {
    begin_time?: string;
    end_time?: string;
    location?: string;
    location_detail?: string;   
}


const WhenWhere = ({data}:{data:WhenWhereProps}) => { 
    return (
        <View style={styles.container}>
           <View style={styles.whenContainer}>
            <Text style={styles.whenTitle}>When</Text>
           </View>
           <Divider style={styles.divider} />
           <View style={styles.whereContainer}>
            <Text style={styles.whereTitle}>Where</Text>
           </View>
        </View>
    )
 }
const styles = StyleSheet.create({
    container:{
        paddingHorizontal:10,
    },
    whenContainer:{
        borderLeftWidth:4,
        height:18,
        borderLeftColor:'#8560A9',
        paddingHorizontal:10,
        flexDirection:'row',
        justifyContent:'space-between',
    },
    whereContainer:{
        borderLeftWidth:4,
        height:18,
        borderLeftColor:'#8560A9',
        paddingHorizontal:10,
        flexDirection:'row',
        justifyContent:'space-between',
    },
    whenTitle:{
        fontSize:16,
        fontWeight:'600',
        color:'#8560A9',
    },
    whereTitle:{
        fontSize:16,
        fontWeight:'600',
        color:'#8560A9',
    },
    divider:{
        marginVertical:5,
        borderBottomWidth:1,
        borderBottomColor:'#E8E8E8',
        width:'95%',
        alignSelf:'center',
    },
});
 export default WhenWhere;