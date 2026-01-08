import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Tab } from '@rneui/themed';


const DetailTab= () => {
    return (
        <View style={styles.tabContainer}>
            <Tab>
                <Tab.Item title="Details" titleStyle={styles.tabItem} />
                <Tab.Item title="Participants" titleStyle={styles.tabItem} />
                <Tab.Item title="Comments" titleStyle={styles.tabItem} />
            </Tab>
        </View>
    )
}

const styles = StyleSheet.create({
    tabContainer: {
      marginTop:5,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#E8E8E8',
        borderTopWidth: 1,
        borderTopColor: '#E8E8E8',
    },
    tabItem: {
        fontSize: 12,
        color: '#8C8C8C',
     
    },
});

export default DetailTab;
