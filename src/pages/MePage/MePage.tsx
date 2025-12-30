import React from 'react';
import { View, Text, SafeAreaView ,StyleSheet,Image} from 'react-native';
import HomeHeader from '../../components/HomeHeader';
import { Tab,TabView } from '@rneui/themed';
import { Button } from '@rneui/themed';
    import { Card } from '@rneui/themed';
const MePage = () => {
    const [index, setIndex] = React.useState(0);
    return (
        <SafeAreaView style={styles.container}>
          <HomeHeader />
          {/* profile 部分 */}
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
           {/* tab 部分 */}
        <Tab
      value={index}
      onChange={(e) => setIndex(e)}
      style={styles.tabContainer}
    >
      <Tab.Item
      style={styles.tabItem}
        title={
          <View style={styles.tabTitleContainer}>
            <Image
              source={require('../../../assets/icons/heart.png')}
              style={{width: 16, height: 16, marginRight: 6,}}
            />
            <Text style={styles.tabItemTitle}>Like</Text>
          </View>
        }
      />
      <Tab.Item
      style={styles.tabItem}
        title={
          <View style={styles.tabTitleContainer}>
            <Image
              source={require('../../../assets/icons/check.png')}
              style={styles.tabIcon}
            />
            <Text style={styles.tabItemTitle}>Going</Text>
          </View>
        }
      />
      <Tab.Item
      style={styles.tabItem}
        title={
          <View style={styles.tabTitleContainer}>
            <Image
              source={require('../../../assets/icons/footprint.png')}
              style={styles.tabIcon}
            />
            <Text style={styles.tabItemTitle}>Past</Text>
          </View>
        }
      />
    </Tab>

    <TabView value={index} onChange={setIndex} animationType="spring">
      <TabView.Item style={{ backgroundColor: 'white', width: '100%' }}>
        <Text >like</Text>
      </TabView.Item>
      <TabView.Item style={{ backgroundColor: 'white', width: '100%' }}>
        <Text >going</Text>
      </TabView.Item>
      <TabView.Item style={{ backgroundColor: 'white', width: '100%' }}>
        <Text >past</Text>
      </TabView.Item>
    </TabView>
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
    tabContainer: {
        height: 50,
        alignItems: 'center',
        marginTop: 25,
     borderTopWidth: 1,
     borderTopColor: '#E8E8E8',
     borderBottomWidth: 1,
     borderBottomColor: '#E8E8E8',
    },
    tabItem: {
    
    },
    tabTitleContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabIcon: {
      width: 20,
      height: 20,
      marginRight: 6,
    },
    tabItemTitle: {
      fontSize: 12,
      color: '#8C8C8C',
    },
  });

export default MePage;