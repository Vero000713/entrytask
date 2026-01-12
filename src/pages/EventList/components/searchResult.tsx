import { View ,Text,StyleSheet,TouchableOpacity} from "react-native";
import { useEffect } from "react";

const SearchResult = ({ activitiesCount, searchParams ,setSearchParams,setIfSearchResult,fetchEventsData}: { activitiesCount: number, searchParams: { date: string, channel: { id: number, name: string } }, setSearchParams: (params: { date: string, channel: { id: number, name: string } }) => void, setIfSearchResult?: (ifSearchResult: boolean) => void, fetchEventsData?: (offset?: number, params?: { date: string, channel: { id: number, name: string } }) => void }) => { 
    
    const clearSearch = () => {
        console.log('clearSearch');
        const resetParams = { date: 'ANYTIME', channel: { id: 0, name: 'ALL' } };
        setSearchParams(resetParams);
        if (setIfSearchResult) {
            setIfSearchResult(false);
        }
        if (fetchEventsData) {
            console.log('clearSearch: calling fetchEventsData');
            fetchEventsData(0, resetParams);
        } else {
            console.log('clearSearch: fetchEventsData is undefined');
        }
    }
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.results}>{activitiesCount} Results</Text>
                <TouchableOpacity style={styles.clearSearchButton} onPress={clearSearch}>
                <Text style={styles.clearSearchButtonText}>CLEAR SEARCH</Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.description}>Searched for {searchParams?.channel?.name || 'ALL'} Activities</Text>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        height:70,
        backgroundColor: '#FAF9FC',
        justifyContent: 'center',
        padding:10,
        
    },
    header: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 30,
        width: '100%',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    results: {
        fontSize: 16,
        fontWeight: '600',
        color: '#8560A9',
    },
    description: {
        fontSize: 12,
        fontWeight: '400',
        color: '#67616D',
        paddingHorizontal: 30,
    },
    clearSearchButton: {
       borderRadius: 12,
       paddingHorizontal: 10,
       height: 24,
       alignItems: 'center',
       justifyContent: 'center',
        backgroundColor: '#D5EF7F',
    },
    clearSearchButtonText: {
        fontSize: 10,
        fontWeight: '600',
        color: '#67616D',
    },
});
export default SearchResult;