import { View, Text, StyleSheet, Image, TouchableOpacity ,TextInput} from 'react-native';
import { useState } from 'react';
import { postEventComment } from '../../../services/eventDetail';
import { likeEvent, leaveEvent, joinEvent ,unlikeEvent} from '../../../services/eventList';
const ActionBar = ({ifComment,eventId,comment,setComment,onToggleComment,me_likes,me_going,setMeLikes,setMeGoing,onRefreshUsers}:{ifComment:boolean,eventId:number,comment:string,setComment: (text: string) => void,onToggleComment: (isSendComment: boolean) => void,me_likes:boolean,me_going:boolean,setMeLikes: (me_likes: boolean) => void,setMeGoing: (me_going: boolean) => void,onRefreshUsers?: () => void}) => {
    

   
    const sendComment = (comment: string) => {
        console.log('comment eventId',eventId);
        console.log('comment comment',comment);
        postEventComment(eventId,comment).then((res)=>{

            console.log('res',res);
            onToggleComment(true);
        }).catch((err)=>{
            console.log('err',err);
        })
    }
    const handleLikeEvent = (eventId: number) => {
        console.log('handleLikeEvent eventId',eventId);
        if(me_likes){
            unlikeEvent(eventId).then((res)=>{
                console.log('res',res);
                setMeLikes(false);
                if (onRefreshUsers) {
                    onRefreshUsers();
                }
            }).catch((err)=>{
                console.log('err',err);
            })
        }
        else{
            likeEvent(eventId).then((res)=>{
                console.log('res',res);
                setMeLikes(true);
                if (onRefreshUsers) {
                    onRefreshUsers();
                }
            }).catch((err)=>{   
                console.log('err',err);
            })
        }
    }
    const handleGoingEvent = (eventId: number) => {
        if(me_going){
            leaveEvent(eventId).then((res)=>{
                console.log('res',res);
                setMeGoing(false);
                if (onRefreshUsers) {
                    onRefreshUsers();
                }
            }).catch((err)=>{
                console.log('err',err);
            })
        }
        else{
            joinEvent(eventId).then((res)=>{
                console.log('res',res);
                setMeGoing(true);
                if (onRefreshUsers) {
                    onRefreshUsers();
                }
            }).catch((err)=>{
                console.log('err',err);
            })
        }
    }
    return (
        <View >
            {ifComment ? (
               <View style={styles.container}>
                <TouchableOpacity style={styles.iconCloseContainer}
                onPress={()=>{onToggleComment(false)}}><Image source={require('../../../assets/icons/close.png')} style={styles.closeIcon} /></TouchableOpacity>
                <View style={styles.inputContainer}>
                    <TextInput placeholder="Leave your comment here" style={styles.input} value={comment} onChangeText={setComment} />
                </View>
                <TouchableOpacity style={styles.sendIconContainer} onPress={()=>{sendComment(comment)}}>
                    <Image source={require('../../../assets/icons/send.png')} style={styles.sendIcon} />
                </TouchableOpacity>
               </View>
            
            ) : (
                <View style={styles.container}>
                    <TouchableOpacity style={styles.iconContainer}
                    onPress={()=>{onToggleComment(false)}}><Image source={require('../../../assets/icons/comment.png')} style={styles.icon} 
                    
                    /></TouchableOpacity>
                    
                <TouchableOpacity style={styles.iconContainer}
                onPress={()=>{handleLikeEvent(eventId)}}>
                    {me_likes?<Image source={require('../../../assets/icons/detail_like.png')} style={styles.icon} />:<Image source={require('../../../assets/icons/detail_heart.png')} style={styles.icon} />}</TouchableOpacity>
                <TouchableOpacity style={[styles.iconContainer, styles.checkContainer]}
                onPress={()=>{handleGoingEvent(eventId)}}>
                    {me_going?<Image source={require('../../../assets/icons/detail_going.png')} style={styles.iconCheck} />:<Image source={require('../../../assets/icons/detail_check.png')} style={styles.iconCheck} />}
                    <Text style={me_going?styles.checkTextActive:styles.checkText}>{me_going?'I am going':'Join'}</Text>
                    </TouchableOpacity>
                </View>
            )}
            



            

        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        height: 56,
        position: 'absolute',
        bottom: 5,
        left: 0,
        right: 0,
        

    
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
        fontWeight: '600',
        color: "#788C36",
    },
    checkTextActive: {
        fontSize: 14,
        fontWeight: '600',
        color: "#8560A9",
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
        height:35,
        fontSize: 14,
       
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