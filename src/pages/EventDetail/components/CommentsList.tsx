import { View, Text , StyleSheet} from 'react-native';
import { useEffect, useState } from 'react';
import { fetchEventComments } from '../../../services/eventDetail';
interface CommentsListProps {
    eventId: number;
}

const CommentsList=({eventId}:CommentsListProps)=>{
    const [comments,setComments]=useState<any[]>([]);
    useEffect(()=>{
        if(eventId){
            fetchEventComments(eventId).then(res=>{
                setComments(res.data.comments);
                console.log(res.data.comments);
                console.log('comments',comments);
            }).catch(err=>{
                console.log(err);
            });
        }
    },[eventId]);
    return (
        <View>
            <Text>CommentsList</Text>
            {comments.map((comment,index)=>(
                <View key={index} style={styles.commentContainer}>
                    <View style={styles.commentAvatar}>111</View>
                    <View style={styles.commentContent}>222</View>
                </View>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
       
        backgroundColor: 'white',
    },
    commentContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },
    commentAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    commentContent: {
        flex: 1,
    },
});

export default CommentsList;