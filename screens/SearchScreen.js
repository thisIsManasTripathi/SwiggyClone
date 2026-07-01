import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import firestore from '@react-native-firebase/firestore';

import SearchResultItemCard from '../components/SearchResultItemCard';


export default function SearchScreen({ navigation }) {
    const [searchQuery, setSearchQuery] = useState();
    const [restaurants, setRestaurants] = useState('');

    // console.log(navigation)

    useEffect(() => {
        const fetchRestaurants = async () => {
            const data = await firestore().collection("restaurants").get()
            // console.log("use effect ran")
            const resData = data.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            // console.log(resData)
            setRestaurants(resData)
        }
        fetchRestaurants()
    }, [])

    function search(query) {
        let res = [];
        // console.log(query)
        if (query && query.length > 2) {
            for (const item of restaurants) {
                // console.log(item)
                // console.log(item.name.toLowerCase().includes(query.toLowerCase()))
                if (item.name.toLowerCase().includes(query.toLowerCase())) res.push({ name: item.name, type: "restaurant", image: item.imageUrl, id: item.id });
            }
        }
        return res
    }

    let arrOfResults = search(searchQuery)
    // console.log(arrOfResults)

    return (
        <View style={styles.super}>

            <View style={styles.searchBox}>
                <View style={styles.header}>
                    <Pressable onPress={() => { navigation.goBack() }}><MaterialCommunityIcons name="arrow-left" size={30} color="#676a6d" style={{ marginRight: 50 }} /></Pressable>
                    <Text>Search for dishes and restaurants</Text>
                </View>
                <TextInput style={styles.searchBar} placeholder={"Try \'Something\'"} onChangeText={newText => { setSearchQuery(newText) }} placeholderTextColor={"#3f3f3f"} />
            </View>
            <View style={styles.resultBox}>
                <FlatList
                    data={arrOfResults}
                    renderItem={({ item }) => (
                        <SearchResultItemCard
                            name={item.name}
                            type={item.type}
                            image={item.image}
                            itemId={item.id}
                        // navigationObj={navigation}
                        />
                    )}
                />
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
        paddingVertical: 40,
        paddingHorizontal: 20,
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
        gap: 5
    }

})