import { View, Text, StyleSheet, Image, TouchableOpacity, } from 'react-native';
import { useState, useEffect, } from 'react';
import { fetchChannels } from '../../../services/eventList';
const SearchDrawer = ({ showDrawer, setShowDrawer, searchParams, setSearchParams, onSearch }: { showDrawer: boolean, setShowDrawer: (show: boolean) => void, searchParams: { date: string, channel: { id: number, name: string } }, setSearchParams: (params: { date: string, channel: { id: number, name: string } } | ((prev: { date: string, channel: { id: number, name: string } }) => { date: string, channel: { id: number, name: string } })) => void, onSearch: (params: { date: string, channel: { id: number, name: string } }) => void }) => {

  const [dateList, setDateList] = useState(['ANYTIME', 'TODAY', 'TOMORROW', 'THIS WEEK', 'THIS MONTH', 'LATER']);
  const [channelList, setChannelList] = useState<string[]>([]);


  const handleDatePress = (date: string) => {
    setSearchParams((prev: { date: string, channel: { id: number, name: string } }) => ({ ...prev, date: date }));
    console.log('handleDatePress', date);
  }


  const handleChannelPress = (channel: any) => {
    setSearchParams((prev: { date: string, channel: { id: number, name: string } }) => ({ ...prev, channel: { id: channel.id, name: channel.name } }));
    console.log('handleChannelPress', channel.id, channel.name);
  }


  const handleSearchPress = () => {
    console.log('handleSearchPress', showDrawer);
    setShowDrawer(!showDrawer);
    onSearch( searchParams );
  }
  useEffect(() => {
    fetchChannels().then((res) => {
      console.log('res', res);
      if (res.data) {
        setChannelList([{ id: 0, name: 'ALL' }, ...res.data.channels]);
      }
    }).catch((err) => {
      console.log('fetchChannels error', err);
    });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.dateContainer}>
        <Text style={styles.titleText}>DATE</Text>
        <View style={styles.dateListContainer}>
          {dateList.map((item, index) => (
            <TouchableOpacity key={index} style={searchParams.date === item ? styles.dateItemContainerActive : styles.dateItemContainer} onPress={() => handleDatePress(item)}>
              <Text key={index} style={searchParams.date === item ? styles.dateItemActive : styles.dateItem}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={styles.channelContainer}>
        <Text style={styles.titleText}>CHANNEL</Text>

        <View style={styles.channelListContainer}>
          {channelList.map((item: any, index) => (
            <TouchableOpacity key={item.id} style={searchParams.channel?.id === item.id ? styles.channelItemContainerActive : styles.channelItemContainer} onPress={() => handleChannelPress(item)}>
              <Text style={searchParams.channel?.id === item.id ? styles.channelItemActive : styles.channelItem}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <TouchableOpacity style={styles.searchButtonContainer} onPress={() => { handleSearchPress() }}>
        <View style={styles.searchButtonIconContainer}>
          <Image source={require('../../../assets/icons/search.png')} style={styles.searchButtonIcon} />
            <Text style={styles.searchButtonText}>SEARCH</Text>
         
        </View>
        {searchParams.channel && <Text style={styles.searchDescription}>{searchParams.channel.name} activities</Text>}
      </TouchableOpacity>


    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: '100%',
    backgroundColor: '#453257',
    paddingTop: 16,
    paddingHorizontal: 8,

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
    gap: 3,
  },
  dateItem: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',


  },
  dateItemContainerActive: {
    height: 24,
    alignItems: 'center',
    paddingHorizontal: 10,
    justifyContent: 'center',
    backgroundColor: '#E5F7A9',
    borderRadius: 12,
  },
  dateItemContainer: {
    paddingHorizontal: 10,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',

  },
  dateItemActive: {
    fontSize: 14,
    fontWeight: '600',
    color: '#453257',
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
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D3C1E5',
    borderRadius: 12,

  },
  channelItemContainerActive: {
    height: 24,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#D3C1E5',
    borderRadius: 12,
    fontSize: 12,
    fontWeight: '600',
    backgroundColor: '#E5F7A9',
  },
  channelItem: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',


  },
  channelItemActive: {
    fontSize: 12,
    fontWeight: '600',
    color: "#453257"
  },
  searchButtonContainer: {
    position: 'absolute',
    bottom: 0,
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
  searchButtonIconContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchDescription: {
    fontSize: 10,
    fontWeight: '400',
    color: '#8560A9',
  },

});

export default SearchDrawer;