import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';


export default function SearchResultItemCard(props) {
    const navigation = useNavigation();
    // console.log(props.itemId)
    return (
        <Pressable style={styles.card} onPress={()=>{navigation.navigate("Restaurant", { restaurantId: props.itemId })}}>
            <Image style={props.type=="restaurant"?styles.restImage:styles.dishImage} source={{ uri: props.image }} />
            <View style={{alignItems: "left", width:"80%", padding:10, justifyContent:"flex-start", paddingLeft:20}}>
                <Text style={{fontWeight:600, fontSize:16}}>{props.name}</Text>
                <Text>{props.type}</Text>
            </View>
        </Pressable>
    )
}
const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        // flex:1,
        alignItems: "center"
    },
    restImage: {
        width: 60,
        height: 60,
        borderRadius: 20,
    },
    dishImage: {
        width: 60,
        height: 60,
        borderRadius: 50,
    }

})