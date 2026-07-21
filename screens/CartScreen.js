import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import firestore from '@react-native-firebase/firestore';

import { useContext } from "react";
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';
import AdvanceAddButton from '../components/AdvanceAddButton';


export default function CartScreen({ route, navigation }) {

    const { cartItems, setCartItems, cartRestaurant, findTotalCartAmount } = useContext(CartContext);
    const { appUser } = useContext(UserContext);
    // console.log(cartItems)
    useEffect(() => {
        if (cartItems.length === 0) {
            navigation.goBack();
        }
    }, [cartItems, navigation]);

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

    async function placeOrder() {
        console.log("order initiated...")
        const randDocId = firestore().collection('orders').doc().id;
        console.log(randDocId)
        // return
        console.log("order processing...")
        await firestore()
            .collection("orders")
            .doc(randDocId)
            .set({
                restaurantId: cartRestaurant.restaurantId,
                orderPrice: amountToPay,
                userId: appUser.userId,
                orderedAt: firestore.Timestamp.fromDate(new Date()),
                // deliveryTime: ,
                orderedItems: cartItems,
                
            });
            console.log("order placed")
    }

    let itemTotal = findTotalCartAmount();
    let deliveryFee = (itemTotal < 149) ? 30 : 0;
    let tax = Math.round(((itemTotal + deliveryFee) * 0.18) * 100) / 100;
    let amountToPay = Math.round(((itemTotal + deliveryFee) * 1.18) * 100) / 100;

    function findItemInCart(itemId) {
        for (let item of cartItems) {
            if (item.id == itemId) {
                return item;
            }
        }
        return 0;
    }

    // if (cartItems.length == 0) {
    //     navigation.goBack();
    // }
    // **LESSON** -
    // Don't change navigtion state while the UI is still rendering,
    // use useEffect cause it's called when the rendering is complete

    return (
        <View style={styles.super}>
            <View style={styles.topBar}>
                <Pressable onPress={() => { navigation.goBack() }}><MaterialCommunityIcons name="arrow-left" size={30} color="#717171" /></Pressable>
                <Text style={{ fontSize: 18, fontWeight: 600, color: "#3c3c3c", marginLeft: 15 }}>{cartRestaurant.name}</Text>
            </View>
            <View>
                <FlatList
                    data={cartItems}
                    style={styles.cartBox}
                    renderItem={({ item }) => (
                        <View style={styles.cartBoxEntry}>
                            <View style={{ width: "60%", padding: 10 }}>
                                <Text style={styles.itemNameLabel}>{item.name}</Text>
                            </View>
                            <View style={{ flexDirection: "row", gap: 10, width: "40%" }}>
                                <View style={{ width: "50%", alignItems: "center" }}>
                                    <AdvanceAddButton
                                        itemId={item.id}
                                        updateQuantity={updateQuantity}
                                        quantity={item.quantity}
                                    />
                                </View>
                                <View style={{ textAlign: "center" }}>
                                    <Text style={styles.itemPriceLabel}>₹{findItemInCart(item.id).price * findItemInCart(item.id).quantity}</Text>
                                </View>
                            </View>
                        </View>
                    )}
                />

                <View style={styles.billingMenuBox}>
                    <View style={styles.billingMenuBoxEntry}>
                        <Text style={styles.billingMenuBoxEntryLabel}>
                            Item Total
                        </Text>
                        <Text style={styles.billingMenuBoxEntryPrice}>
                            ₹{itemTotal}
                        </Text>
                    </View>
                    <View style={styles.billingMenuBoxEntry}>
                        <Text style={styles.billingMenuBoxEntryLabel}>
                            Delivery Fee
                        </Text>
                        <Text style={styles.billingMenuBoxEntryPrice}>
                            {deliveryFee ? `₹${deliveryFee}` : "FREE"}
                        </Text>
                    </View>
                    <View style={styles.billingMenuBoxEntry}>
                        <Text style={styles.billingMenuBoxEntryLabel}>
                            GST & other charges
                        </Text>
                        <Text style={styles.billingMenuBoxEntryPrice}>
                            ₹{tax}
                        </Text>
                    </View>
                    <View style={styles.billingMenuBoxEntry}>
                        <Text style={[styles.billingMenuBoxEntryLabel, styles.mainEntry]}>
                            To Pay
                        </Text>
                        <Text style={[styles.billingMenuBoxEntryPrice, styles.mainEntry]}>
                            ₹{amountToPay}
                        </Text>
                    </View>


                </View>
            </View>
            <Pressable style={styles.logOutBtn} onPress={()=> {placeOrder()}}>
                <Text style={styles.buttonText}>Place order</Text>
            </Pressable>
        </View>
    )
}
const styles = StyleSheet.create({
    super: {
        flex: 1,
        backgroundColor: "#f0f0f5",

        // paddingHorizontal: 15,
        // paddingVertical: 40
        // justifyContent: "center"
    },
    topBar: {
        backgroundColor: "#fff",
        paddingHorizontal: 20,
        paddingVertical: 25,
        flexDirection: "row",
        alignItems: "center"
    },
    cartBox: {
        padding: 10,
        gap: 5,
        marginTop: "20%",
        backgroundColor: "#fff",
        width: "90%",
        margin: "auto",
        borderRadius: 20
    },
    cartBoxEntry: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
        // marginBottom:3,
        // padding:10
    },
    itemPriceLabel: {
        marginLeft: 7,
    },
    itemNameLabel: {
        fontWeight: 500,
        color: "#4a4a4a"
    },
    billingMenuBox: {
        backgroundColor: "#fff",
        padding: 20,
        gap: 10,
        width: "90%",
        margin: "auto",
        borderRadius: 20,
        marginTop: 80

    },
    billingMenuBoxEntry: {
        flexDirection: "row",
        justifyContent: "space-between"
    },
    billingMenuBoxEntryLabel: {
        // color: "red"
        color: "#6b6d6f",
        borderBottomWidth: 0.5
        // textDecorationLine: "underline",
        // textDecorationStyle: "dashed"
    },
    billingMenuBoxEntryPrice: {
    },
    mainEntry: {
        fontWeight: 800,
        color: "#000",
        marginTop: 10,
        borderBottomWidth: 0
    },
})