import { View, Text, StyleSheet, Image ,TouchableOpacity} from 'react-native';
import { useEffect, useImperativeHandle, useState ,forwardRef} from 'react';
import { fetchEventComments } from '../../../services/eventDetail';
import { secureUrl } from '../../../utils/formats';
import { formatRelativeTime } from '../../../utils/formats';
interface CommentsListProps {
    eventId: number;
    onReplyPress: (username: string) => void;
}

export interface CommentsListRef {
    refreshComments: () => void;
}

// 接受父组件的ref
const CommentsList = forwardRef<CommentsListRef, CommentsListProps>(({ eventId,onReplyPress}, ref) => {
    const [comments, setComments] = useState<any[]>([]);


 

    //刷新评论列表方法
    const refreshComments = () => {
        console.log('refreshComments eventId',eventId);
        fetchEventComments(eventId).then(res => {
            setComments(res.data.comments);
        }).catch(err => {
            console.log(err);
        });
    }
    // 将 refreshComments 方法暴露给父组件
    useImperativeHandle(ref, () => ({
        refreshComments
    }), [eventId]);


    useEffect(() => {
        if (eventId) {
            refreshComments();
        }
        
    }, [eventId]);

    // 如果 comments 不存在或为空，不显示组件
    if (!comments || comments.length === 0) {
        return null;
    }

    return (
        <View>
            {comments.map((comment, index) => (
                <View key={index} style={styles.commentContainer}>
                    <View style={styles.commentAvatar}>
                        <Image source={{ uri: secureUrl(comment.user.avatar) }} style={styles.commentAvatarImage} />
                    </View>
                    <View style={styles.commentContent}>
                        <View style={styles.commentHeader}>
                            <Text style={styles.commentUsername}>{comment.user.username}
                            
                            </Text>
                            <Text style={styles.commentTime}>{formatRelativeTime(comment.create_time as string)=='Just now'?'Just now':`${formatRelativeTime(comment.create_time as string)} ago`}</Text>
                            <TouchableOpacity style={styles.replyButton}
                            onPress={()=>{onReplyPress(comment.user.username)}}
                            >
                                <Image source={require('../../../assets/icons/reply.png')} style={styles.replyButtonImage} />
                            </TouchableOpacity>
                        </View>
                        <View>
                            <Text style={styles.commentContentText}>{comment.comment}</Text>
                        </View>
                    </View>

                </View>
                
            ))}
        </View>
    )
});

const styles = StyleSheet.create({
    container: {

        backgroundColor: 'white',
       
    },
    commentContainer: {
        display: 'flex',
        flexDirection: 'row',
        padding: 16,
    },
    commentAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E8E8E8',
        marginRight: 16,
    },
    commentAvatarImage: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    commentHeader: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
 
    },
    commentUsername: {
        fontSize: 12,
        color: '#8560A9',
       
    },
    commentTime: {
        fontSize: 10,
        color: '#BABABA',
        marginLeft: 16,
    },
    commentContent: {
        flex: 1,
    },
    commentContentText: {
        fontSize: 14,
        color: '#67616D',
    },
    replyButton: {
        marginLeft: 'auto', 
    },
    replyButtonImage: {
        width: 16,
        height: 14
    },
});

export default CommentsList;