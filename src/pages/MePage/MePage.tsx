import React from 'react';
import { View, Text, SafeAreaView ,StyleSheet,Image} from 'react-native';
import HomeHeader from '../../components/HomeHeader';
import { Button } from '@rneui/themed';
    import { Card } from '@rneui/themed';
const MePage = () => {
    return (
        <SafeAreaView style={styles.container}>
          <HomeHeader />
          <View style={styles.profileContainer}>
         
          <Image source={require('../../../assets/icons/default.png')} style={styles.profileImage} />
           <Text style={styles.profileUsername}>Username</Text>
           <View style={styles.profileEmailContainer}>
           <Image
                source={require('../../../assets/icons/email.png')} // 根据你的图片路径调整
                style={styles.smallIcon}
              />
          <Text style={styles.profileEmail}>
            myusername@gmail.com
          </Text>
</View>
        </View>
        </SafeAreaView>
      );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'white',
    },
    profileContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 20,
    },
    profileImage: {
        marginTop: 35,
      width: 100,
      height: 100,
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

export default MePage;