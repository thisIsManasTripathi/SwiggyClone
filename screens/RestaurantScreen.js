globalThis.RNFB_SILENCE_MODULAR_DEPRECATION_WARNINGS = true;
import { useState, useEffect, useContext } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import firestore from '@react-native-firebase/firestore';

import { CartContext } from '../context/CartContext';
import AdvanceAddButton from '../components/AdvanceAddButton';
import CartFloatingSection from '../components/CartFloatingSection';


export default function RestaurantScreen({ route, navigation }) {
    // console.log(route.params.restaurantId)
    const [restaurantMenu, setRestaurantMenu] = useState();
    const [restaurantDetails, setRestaurantDetails] = useState(null);
    const { cartItems, setCartItems, cartRestaurant, setCartRestaurant } = useContext(CartContext);

    useEffect(() => {

        const fetchRestaurantDetails = async () => {
            try {
                const data = await firestore().collection("restaurants").doc(route.params.restaurantId).get();

                // console.log("use effect ran of rest")
                // const resData = data.map(doc => ({
                //     ...doc.data()
                // }))
                // console.log("here goes the rest details : ", data.data())
                setRestaurantDetails({...data.data(), restaurantId: route.params.restaurantId});
                // console.log("restaurant obj: )
            }
            catch (err) {
                console.log("DETAILS ERROR:", err);
            }
        }


        const fetchRestaurantMenu = async () => {
            const data = await firestore().collection("menuItems").where("restaurantId", "==", route.params.restaurantId).get()
            // console.log("use effect ran")
            const resData = data.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))
            // console.log(resData)

            setRestaurantMenu(resData)
        }
        fetchRestaurantDetails()
        fetchRestaurantMenu()
    }, [])

    function addToCart(item) {
        // console.log("item : ",item)
        // console.log(cartItems)
        setCartItems(prevCart => {
            let modCart = [...prevCart];
            let modItem = { ...item, quantity: 1 };
            modCart.push(modItem);
            return modCart;
        })
        setCartRestaurant(restaurantDetails);
        console.log(cartRestaurant)
    }

    function updateQuantity(itemId, operation) {
        setCartItems(prevCart => {
            let modCart = [...prevCart];
            for (let [index, item] of modCart.entries()) {
                if (item.id == itemId) {
                    if ((item.quantity + operation) == 0) {
                        modCart.splice(index, 1);
                    }
                    else {
                        modCart[index].quantity += operation;
                    }
                    break
                }
            }
            console.log("mod Cart : ", modCart)
            return modCart;
        });
    }
    function findItemInCart(itemId) {
        for (let item of cartItems) {
            if (item.id == itemId) {
                return item;
            }
        }
        return 0;
    }

    // console.log(restaurantDetails)
    if (restaurantDetails) {
        return (
            <View style={{ flex: 1 }}>
                <View style={styles.introBox}>
                    <View style={styles.menuButtons}>
                        <Pressable onPress={() => { navigation.goBack() }}><MaterialCommunityIcons name="arrow-left" size={30} color="#fff" /></Pressable>
                        <View style={{ flexDirection: "row", gap: 10 }}>
                            <MaterialCommunityIcons name="heart-outline" size={30} color="#fff" />
                            <MaterialCommunityIcons name="share-variant-outline" size={30} color="#fff" />
                        </View>
                    </View>
                    <View style={styles.introCard}>
                        <View style={styles.texLabel}>
                            <Text style={{ fontSize: 22, fontWeight: 900 }}>
                                {restaurantDetails.name}
                            </Text>
                            <Text style={{ color: "#8f9193", fontSize: 12, fontWeight: 500 }}>
                                {restaurantDetails.deliveryTime} | {restaurantDetails.address.split(",")[0]}
                            </Text>
                        </View>
                        <View style={styles.ratingLabel}>
                            <Text style={{ color: "#fff", fontWeight: 600 }}>
                                {restaurantDetails.rating}
                            </Text>
                            <MaterialCommunityIcons name="star" size={18} color="#fff" />
                        </View>
                    </View>
                </View>
                <View style={styles.main}>
                    <Text style={{ fontSize: 20, fontWeight: 700, marginRight: "auto", marginLeft: 20, marginBottom: 20 }}>
                        Our Menu
                    </Text>
                    <FlatList
                        data={restaurantMenu}
                        numColumns={2}
                        columnWrapperStyle={{
                            justifyContent: "space-between",
                        }}
                        style={{ width: "90%" }}

                        renderItem={({ item }) => (
                            <View style={styles.menuCard}>
                                <Image source={{ uri: item.imageUrl }} style={{ width: "100%", aspectRatio: 1, borderRadius: 20, marginBottom: 10 }} />
                                <View>
                                    <Text style={{ fontWeight: 600 }}>
                                        {item.name}
                                    </Text>
                                    <View style={styles.menuDetails}>
                                        <Text style={{ fontWeight: 500 }}>
                                            ₹{item.price}
                                        </Text>
                                        {!(findItemInCart(item.id)) ?
                                            <Pressable style={styles.addButton} onPress={() => { addToCart(item) }}>
                                                <Text style={{ color: "#1ba672", fontWeight: 500, fontSize: 13 }}>
                                                    ADD
                                                </Text>
                                            </Pressable> :
                                            <AdvanceAddButton
                                                itemId={item.id}
                                                quantity={findItemInCart(item.id).quantity}
                                                updateQuantity={updateQuantity}
                                            />}


                                    </View>
                                </View>
                            </View>
                        )}

                    />

                </View>
                {(cartItems.length > 0) ?
                    <CartFloatingSection
                        restaurant={cartRestaurant}
                        navigationObj={navigation}
                    />
                    : null}
            </View>
        )
    }
    else {
        return (
            <Text>Loading...</Text>
        )
    }
}
const styles = StyleSheet.create({
    introBox: {
        backgroundColor: "#000",
        borderRadius: 30,
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        padding: 20,
        paddingBlock: 50,
        gap: 25
    },
    introCard: {
        // width: "80%",
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        paddingBlock: 40,
        justifyContent: "space-between",
        alignItems: "center"
    },
    menuButtons: {
        flexDirection: "row",
        justifyContent: "space-between"
    },
    texLabel: {
        // backgroundColor: "#fff"
    },
    ratingLabel: {
        // height: 30,
        backgroundColor: "#116649",
        flexDirection: "row",
        alignItems: "center",
        borderRadius: 20,
        padding: 10,
        paddingVertical: 3
    },
    addButton: {
        borderColor: "#c3c3c3",
        borderWidth: 1,
        padding: 15,
        paddingVertical: 3,
        borderRadius: 8
    },
    main: {
        // backgroundColor: "#262626",
        alignItems: "center",
        marginTop: 20,
        flex: 1,
    },
    menuCard: {
        width: "48%",
        marginBottom: 25
    },
    menuDetails: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20
    }


})