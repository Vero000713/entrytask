import * as React from "react";
import { View, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from '@react-navigation/native';
import { useUserStore } from '../stores/useUserStore';
interface HeaderProps {
  showHomeIcon?: boolean; // show home icon instead of search
  handleShowDrawer?: () => void;
}

const Header: React.FC<HeaderProps> = ({ showHomeIcon = false, handleShowDrawer = () => {} }) => {
  const navigation = useNavigation();
  const user = useUserStore(state => state.user);
  return (
    <View style={styles.header}>
      {/* 左边图标 */}
      <TouchableOpacity
        style={styles.rightContainer}
        onPress={() => {
          if(showHomeIcon){
            navigation.navigate('EventList' as never);
          }else{
            
            handleShowDrawer();
          
          }
        }}
      >
      <View style={styles.leftContainer}>
        <Image
          source={
            showHomeIcon
              ? require('../assets/icons/home.png')
              : require('../assets/icons/search.png')
          }
          style={[styles.icon, { tintColor: "black" }]}
        />
      </View>
      </TouchableOpacity>
      {/* 中间图标 */}
      <View style={styles.centerContainer}>
        <Image
          source={require('../assets/icons/logo.png')}
          style={[styles.icon, { tintColor: "#D5EF7F" }]}
        />
      </View>

      {/* 右边图标 */}
      <TouchableOpacity
        style={[styles.rightContainer,]}
        onPress={() => {
          navigation.navigate('MePage' as never);
        }}
      >
        <Image
          source={user?.avatar ? { uri: (user.avatar) } : require('../assets/icons/default.png')}
          style={[styles.icon,styles.avatar]}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#8560A9",
    height: 40,
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: 20,
    paddingRight: 20,
    justifyContent: "space-between",
  },
  leftContainer: {
    alignItems: "flex-start",
  },
  centerContainer: {
    alignItems: "center",
  },
  rightContainer: {
    alignItems: "flex-end",
    justifyContent: 'center',
    width: 44,
    height: 44,
    padding: 10,
  },
  icon: {
    width: 24,
    height: 24,

  },
  avatar: {
    borderRadius: 12,
  },
});

export default Header;

