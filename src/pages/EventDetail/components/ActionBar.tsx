import { View, Text, StyleSheet, Image } from 'react-native';

const ActionBar = () => {
    return (
        <View style={styles.container}>
            <View style={styles.iconContainer}><Image source={require('../../../assets/icons/comment.png')} style={styles.icon} /></View>
            <View style={styles.iconContainer}><Image source={require('../../../assets/icons/detail_heart.png')} style={styles.icon} /></View>
            <View style={[styles.iconContainer, styles.checkContainer]}>
                <Image source={require('../../../assets/icons/detail_check.png')} style={styles.iconCheck} />
                <Text style={styles.checkText}>Join</Text>
                </View>

        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',

        height: 56,
    
    },
    iconContainer: {
        flex: 2,
        height: 56,

        backgroundColor: '#8560A9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkContainer: {
        flex: 3,
        backgroundColor: '#D5EF7F',
        flexDirection: 'row',
    },
    icon: {
        width: 24,
        height: 24,
    },
    iconCheck: {
        width: 21,
        height: 18,
        marginRight: 12,
    },
    checkText: {
        fontSize: 14,
        color: "#788C36",
    },
})

export default ActionBar;