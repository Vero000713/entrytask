import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

type ErrorType = 'network' | 'unavailable' | 'noActivity';

interface ErrorCardProps {
    errorType: ErrorType;  // 指定为明确的字符串字面量类型
    onRetryPress: () => void;
}

const errorTypeMap: Record<ErrorType, { image: any; text: string }> =  {
    network: {
        image: require('../assets/icons/network.png'),
        text: 'Seems like your network is offline. Please check your internet connection and try again.',
    },
    unavailable: {
        image: require('../assets/icons/unavailable.png'),
        text: 'Oops, the bank list is currently unavailablelease come back later and try again.'
    },
    noActivity: {
        image: require('../assets/icons/noActivity.png'),
        text: 'No activity found',
    }
}
const ErrorCard = ({ errorType, onRetryPress }: ErrorCardProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Image source={ errorTypeMap[errorType].image   } style={styles.image}></Image>
                <Text style={styles.text}>{errorTypeMap[errorType].text}</Text>
                {errorType === 'network' && (
                    <TouchableOpacity style={styles.retryButton} onPress={ onRetryPress } >
                        <Text style={styles.retryButtonText}>Try Again</Text>
                    </TouchableOpacity>
                )}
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
        width: 72,
        height: 72,
    },
    text: {
        padding: 20,
        fontSize: 14,
        textAlign: 'center',
        color: '#0000008A',
    },
    retryButton: {
        padding: 10,

    },
    retryButtonText: {
        color: '#EA5F00',
        fontSize: 13,
    },
});

export default ErrorCard;