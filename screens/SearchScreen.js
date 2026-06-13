import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { use } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { restaurants } from '../db/restaurants';
import SearchResultItemCard from '../components/SearchResultItemCard';
import { array } from '@react-native-firebase/app/dist/module/internal/web/firebaseFirestorePipelines';


export default function SearchScreen({ navigation }) {
    const [searchQuery, setSearchQuery] = useState();

    function search(query){
        let res = [];
        // console.log(query)
        if (query && query.length > 2){
            for (const item of restaurants) {
                // console.log(item)
                // console.log(item.name.toLowerCase().includes(query.toLowerCase()))
                if (item.name.toLowerCase().includes(query.toLowerCase())) res.push({name: item.name, type: "restaurant", image:item.image});
            }
        }
        return res
    }

    let arrOfResults = search(searchQuery)
    // console.log(arrOfResults)
    let searchResultCards = arrOfResults.map(item => { return (
        <SearchResultItemCard 
            name={item.name}
            type={item.type}
            image={item.image}
        />
    )   
    })
    
    return (
        <View style={styles.super}>

            <View style={styles.searchBox}>
                <View style={styles.header}>
                    <Pressable onPress={() => { navigation.goBack() }}><MaterialCommunityIcons name="arrow-left" size={30} color="#676a6d" style={{marginRight:50}}/></Pressable>
                    <Text>Search for dishes and restaurants</Text>
                </View>
                <TextInput style={styles.searchBar} placeholder={"Try \'Lawdenyam Bhojyam\'"} onChangeText={newText => { setSearchQuery(newText) }} placeholderTextColor={"#3f3f3f"} />
            </View>
            <View style={styles.resultBox}>
                {/* {searchQuery ? <Text>"Hello ji"</Text> : null} */}
                {searchResultCards}
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    super: {
        flex: 1,
        backgroundColor: "#000"
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 25,
    },
    searchBox: {
        // width:100,
        paddingVertical:40,
        paddingHorizontal:20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        backgroundColor: "#fff"
    },
    searchBar: {
        // height: 20,
        borderWidth: 2,
        borderColor: '#e4e4e7',
        backgroundColor: "#fff",
        borderRadius: 10,
        // fontSize: 20,
        color: '#000',
        marginBottom: 25,
        padding: 10,
    },
    resultBox: {
        flex: 1,
        backgroundColor: "#fff6ec",
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 15,
        marginTop: 7,
        gap:5
    }

})