import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useUserStore } from '../../../stores/useUserStore';


const ProfileCard: React.FC<any> = () => {
  const user = useUserStore((state: any) => state.user);

  return (
    <View style={styles.profileContainer}>
      <Image 
        source={user?.avatar ? { uri: user.avatar } : require('../../../assets/icons/default.png')} 
        style={styles.profileImage} 
      />
      <Text style={styles.profileUsername}>{user?.username}</Text>
      <View style={styles.profileEmailContainer}>
        <Image
          source={require('../../../assets/icons/email.png')}
          style={styles.smallIcon}
        />
        <Text style={styles.profileEmail}>
          {user?.email}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  profileContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  profileImage: {
    marginTop: 35,
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
  },
  profileUsername: {
    marginTop: 25,
    marginBottom: 10,
    alignSelf: 'center',
    fontSize: 24,
    color: '#67616D',
  },
  profileEmailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallIcon: {
    width: 16,
    marginRight: 8,
  },
  profileEmail: {
    alignSelf: 'center',
    fontSize: 14,
    color: '#8560A9',
  },
});

export default ProfileCard;

