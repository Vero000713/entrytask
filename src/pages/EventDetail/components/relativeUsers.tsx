import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';
import { fetchEventParticipants, fetchEventLikes } from '../../../services/eventDetail';
import { secureUrl } from '../../../utils/formats';

interface RelativeUsersProps {
  eventId: string | number;
}

const RelativeUsers: React.FC<RelativeUsersProps> = ({ eventId }) => {
  const [participants, setParticipants] = useState<any[]>([]);
  const [likes, setLikes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [participantsRes, likesRes] = await Promise.all([
          fetchEventParticipants(eventId),
          fetchEventLikes(eventId),
        ]);

        if (participantsRes.success && participantsRes.data?.users) {
          setParticipants(participantsRes.data.users);
        }
        if (likesRes.success && likesRes.data?.users) {
          setLikes(likesRes.data.users);
        }
      } catch (error) {
        console.error('加载用户数据失败:', error);
      } finally {
        setLoading(false);
      }
    };

    if (eventId) {
      loadData();
    }
  }, [eventId]);

  const renderUserAvatars = (users: any[], maxDisplay: number = 7) => {
    const displayUsers = users.slice(0, maxDisplay);
    const hasMore = users.length > maxDisplay;

    return (
      <View style={styles.avatarsContainer}>
        {displayUsers.map((user, index) => (
          <Image
            key={user.id || index}
            source={{ uri: secureUrl(user.avatar) }}
            style={styles.avatar}
          />
        ))}
        {hasMore && (
          <View style={styles.moreIndicator}>
            <Text style={styles.moreText}>+</Text>
          </View>
        )}
      </View>
    );
  };

  if (loading) {
    return null;
  }

  return (
    <View style={styles.container}>
      {/* Participants Section */}
      {participants.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <View style={styles.leftContent}>
              <Image
                source={require('../../../assets/icons/check.png')}
                style={styles.icon}
              />
              <Text style={styles.countText}>{participants.length} going</Text>
            </View>
            {renderUserAvatars(participants)}
          </View>
        </View>
      )}

      {/* Divider */}
      {(participants.length > 0 && likes.length > 0) && (
        <View style={styles.divider} />
      )}

      {/* Likes Section */}
      {likes.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <View style={styles.leftContent}>
              <Image
                source={require('../../../assets/icons/heart.png')}
                style={styles.icon}
              />
              <Text style={styles.countText}>{likes.length} likes</Text>
            </View>
            {renderUserAvatars(likes)}
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: 'white',
  },
  section: {
 
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    width:100
  },
  icon: {
    width: 16,
    height: 16,
    tintColor: '#8560A9',
    marginRight: 8,
  },
  countText: {
    fontSize: 14,
    color: '#67616D',
  },
  avatarsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  moreIndicator: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#8560A9',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#8560A9',
  },
  moreText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E8E8',
    marginVertical: 16,
  },
});

export default RelativeUsers;

