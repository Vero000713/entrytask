import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";




const LoadingCard = () => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Image source={ require('../assets/icons/loading.png') } style={styles.image}></Image>
                <Text style={styles.text}>Loading...</Text>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {

        height: '90%',
        justifyContent: 'center',  // 垂直居中
        alignItems: 'center',      // 水平居中

    },
    content: {
        height: 200,
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',

    },
    image: {
        width: 32,
        height: 32,
    },
    text: {
        padding: 20,
        fontSize: 14,
        textAlign: 'center',
        color: '#000000DE',
    },
    retryButton: {
        padding: 10,

    },
    retryButtonText: {

        color: '#EA5F00',
        fontSize: 13,

    },
});

export default LoadingCard;