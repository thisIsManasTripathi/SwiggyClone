import { useState, useContext, useEffect, use } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import CustomTextInput from '../components/CustomTextInput';
import MenuCard from '../components/MenuCard';

import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

import { RestaurantContext } from '../context/RestaurantContext';
import { addFields } from '../db/dbModifier';


export default function MenuSuperScreen({ navigation }) {
    const [menuItemArray, setMenuItemArray] = useState([]);
    const { appRestaurant, setAppRestaurant } = useContext(RestaurantContext);


    useEffect(() => {

        const fetchMenuItems = async () => {
            try {
                if (!appRestaurant) return;
                const menuData = await firestore().collection("menuItems").where("restaurantId", "==", appRestaurant.restaurantId).get();
                // console.log("use effect ran")
                const resData = menuData.docs.map(doc => ({
                    itemId: doc.id,
                    ...doc.data()
                }));
                console.log(resData)

                setMenuItemArray(resData);
            }
            catch (err) {
                console.log("ERROR:", err);
            }
        }

        fetchMenuItems();
    }, [])
    return (
        <View style={styles.super}>
            <View style={styles.menuButtons}>
                <Pressable onPress={() => { navigation.goBack() }}><MaterialCommunityIcons name="arrow-left" size={32} color="#595959" /></Pressable>
                <Text style={{ fontSize: 20, fontWeight: 600 }}>Edit Menu</Text>
            </View>

            <View style={styles.main}>
                <FlatList
                    data={menuItemArray}
                    style={{ width: "90%" }}

                    renderItem={({ item }) => (
                        <MenuCard
                            item={item}
                        />
                    )}
                />
            </View>

            <Pressable
                style={styles.fab}
                onPress={() =>
                    navigation.navigate("MenuItemEdit", {
                        mode: "add",
                    })
                }
            >
                <MaterialCommunityIcons
                    name="plus"
                    size={24}
                    color="white"
                />

                <Text style={styles.fabText}>
                    Add Item
                </Text>
            </Pressable>

        </View>
    )
}
const styles = StyleSheet.create({
    super: {
        flex: 1,
        paddingHorizontal: 10,
        paddingVertical: 20,
        alignItems: "center",

    },
    main: {
        width: "100%",
        alignItems: "center",
        gap: 30,
        marginTop: 10,
        // marginBottom: 30,
    },
    menuButtons: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingHorizontal: 20,
        paddingVertical: 15,
        marginBottom: 30,
        // backgroundColor:"#fcfcfc",
        // marginTop:10,
        gap: 20,
    },
    fab: {
        position: "absolute",

        right: 20,
        bottom: 25,

        flexDirection: "row",
        alignItems: "center",

        backgroundColor: "#FC8019",

        paddingHorizontal: 18,
        height: 56,

        borderRadius: 28,

        elevation: 8,

        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 4,
        },
    },

    fabText: {
        marginLeft: 8,

        color: "white",

        fontWeight: "700",
        fontSize: 16,
    },
});