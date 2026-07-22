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
    }, [appRestaurant])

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

        </View>
    )
}
const styles = StyleSheet.create({
    super: {
        flex: 1,
        paddingHorizontal: 10,
        paddingVertical: 10,
        alignItems: "center",
    },
    main: {
        width: "100%",
        alignItems: "center",
        gap: 30,
        marginTop: 30,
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
});