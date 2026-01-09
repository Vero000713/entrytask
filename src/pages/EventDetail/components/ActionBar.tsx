import { View, Text, StyleSheet, Image, TouchableOpacity ,TextInput} from 'react-native';
import { useState } from 'react';
const ActionBar = ({ifComment,replyUsername,comment,setComment,onToggleComment}:{ifComment:boolean,replyUsername:string,comment:string,setComment: (text: string) => void,onToggleComment: () => void}) => {

    return (
        <View >
            {ifComment ? (
               <View style={styles.container}>
                <TouchableOpacity style={styles.iconCloseContainer}
                onPress={onToggleComment}><Image source={require('../../../assets/icons/close.png')} style={styles.closeIcon} /></TouchableOpacity>
                <View style={styles.inputContainer}>
                    <TextInput placeholder="Leave your comment here" style={styles.input} value={comment} onChangeText={setComment} />
                </View>
                <View style={styles.sendIconContainer}>
                    <Image source={require('../../../assets/icons/send.png')} style={styles.sendIcon} />
                </View>
               </View>
            
            ) : (
                (<View style={styles.container}>
                    <TouchableOpacity style={styles.iconContainer}
                    onPress={onToggleComment}><Image source={require('../../../assets/icons/comment.png')} style={styles.icon} 
                    
                    /></TouchableOpacity>
                <TouchableOpacity style={styles.iconContainer}><Image source={require('../../../assets/icons/detail_heart.png')} style={styles.icon} /></TouchableOpacity>
                <TouchableOpacity style={[styles.iconContainer, styles.checkContainer]}>
                    <Image source={require('../../../assets/icons/detail_check.png')} style={styles.iconCheck} />
                    <Text style={styles.checkText}>Join</Text>
                    </TouchableOpacity>
                </View>)
            )}
            



            

        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        height: 56,

    
    },
    iconContainer: {
        flex: 2,
        height: 56,
        backgroundColor: '#8560A9',
        alignItems: 'center',
        justifyContent: 'center',
    },

    checkContainer: {
        flex: 3,
        backgroundColor: '#D5EF7F',
        flexDirection: 'row',
    },
    icon: {
        width: 24,
        height: 24,
    },
    iconCheck: {
        width: 21,
        height: 18,
        marginRight: 12,
    },
    checkText: {
        fontSize: 14,
        color: "#788C36",
    },
    closeIcon: {
        width:16,
        height: 16,
    },
    iconCloseContainer: {
        backgroundColor: '#8560A9',
        width:20,
        alignItems: 'center',
        justifyContent: 'center',
        padding:20,

    },
    inputContainer: {
        backgroundColor: '#8560A9',
        flex: 1,
        padding:10,
        paddingRight:14,

        justifyContent: 'center',
    },
    input: {
        backgroundColor: 'white',
        padding:10,
        paddingLeft:20,
        height:32,
       
        borderRadius: 20,
    },
    sendIconContainer: {
        width:64,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#C1E159',
    },
    sendIcon: {
        width: 24,
        height: 24,
    },
})

export default ActionBar;