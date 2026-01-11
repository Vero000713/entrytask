import { View, Text, StyleSheet, Image } from 'react-native';
import { useState,useEffect } from 'react';
import { fetchChannels } from '../../../services/eventList';
const SearchDrawer = () => {

  const [dateList, setDateList] = useState(['ANYTIME', 'TODAY', 'TOMORROW', 'THIS WEEK', 'THIS MONTH', 'LATER']);
  const [channelList, setChannelList] = useState(['ALL', 'CHANNEL_1', 'CHANNEL_2', 'CHANNEL_3', 'CHANNEL_4', 'CHANNEL_5']);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedChannel, setSelectedChannel] = useState('');


  const handleDatePress = (date: string) => {
    setSelectedDate(date);
  }

  const handleChannelPress = (channel: string) => {

    setSelectedChannel(channel);
  }

  useEffect(()=>{
    fetchChannels().then((res)=>{
      console.log('res',res);
      if(res.data){
        setChannelList(res.data.channels.map((item:any)=>item.name));
      
       
      }
    }) .catch((err)=>{
      console.log('fetchChannels error',err);
    });
  },[]);

  return (
    <View style={styles.container}>
      <View style={styles.dateContainer}>
        <Text style={styles.titleText}>DATE</Text>
        <View style={styles.dateListContainer}>
          {dateList.map((item, index) => (
            <Text key={index} style={styles.dateItem}>{item}</Text>
          ))}
        </View>
      </View>
      <View style={styles.channelContainer}>
        <Text style={styles.titleText}>CHANNEL</Text>

        <View style={styles.channelListContainer}>
          {channelList.map((item, index) => (
            <View key={index} style={styles.channelItemContainer}>
              <Text key={index} style={styles.channelItem}>{item}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.searchButtonContainer}>
        <View style={styles.searchButtonIconContainer}>
          <Image source={require('../../../assets/icons/search.png')} style={styles.searchButtonIcon} /> 
          <Text style={styles.searchButtonText}>SEARCH</Text></View>
        </View>
       

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "66%",
    height: '100%',
    backgroundColor: '#453257',
    padding: 10,
  },
  dateContainer: {

    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  dateListContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  dateItem: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',

  },
  titleText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#AC8EC9',
    borderBottomWidth: 1,
    paddingBottom: 5,
    borderBottomColor: '#8560A9',
    marginBottom: 16,
  },
  channelContainer: {

    alignItems: 'center',
    justifyContent: 'center'
  },
  channelListContainer: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  channelItemContainer: {
    height: 24,
    paddingHorizontal:10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D3C1E5',
    borderRadius: 12,

  },
  channelItem: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',


  },
  searchButtonContainer: {
    position: 'absolute',
    bottom:45,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: '#D5EF7F',
    alignItems: 'center',
    justifyContent: 'center'
  },
  searchButtonIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },
  searchButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#453257',
  },
  searchButtonIconContainer:{
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

});

export default SearchDrawer;