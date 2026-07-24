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

        {/* Header */}

        <View style={styles.topBar}>

            <Pressable
                style={styles.backButton}
                onPress={() => navigation.goBack()}
            >
                <MaterialCommunityIcons
                    name="arrow-left"
                    size={26}
                    color="#444"
                />
            </Pressable>

            <View style={{ flex: 1 }}>

                <Text
                    style={styles.restaurantName}
                    numberOfLines={1}
                >
                    {cartRestaurant.name}
                </Text>

                <Text style={styles.itemCount}>
                    {cartItems.length}{" "}
                    {cartItems.length === 1
                        ? "Item"
                        : "Items"}
                </Text>

            </View>

        </View>

        <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}

            contentContainerStyle={styles.scrollContent}

            ListHeaderComponent={
                <>
                    <Text style={styles.sectionTitle}>
                        Your Order
                    </Text>
                </>
            }

            renderItem={({ item }) => (

                <View style={styles.cartCard}>

                    <View style={styles.itemInfo}>

                        <Text style={styles.itemNameLabel}>
                            {item.name}
                        </Text>

                        <Text style={styles.itemPriceLabel}>
                            ₹
                            {
                                findItemInCart(item.id)
                                    .price *
                                findItemInCart(item.id)
                                    .quantity
                            }
                        </Text>

                    </View>

                    <AdvanceAddButton
                        itemId={item.id}
                        updateQuantity={updateQuantity}
                        quantity={item.quantity}
                    />

                </View>

            )}

            ListFooterComponent={
                <>

                    {/* Bill */}

                    <View style={styles.billCard}>

                        <Text style={styles.billTitle}>
                            Bill Details
                        </Text>

                        <View style={styles.billRow}>
                            <Text
                                style={
                                    styles.billLabel
                                }
                            >
                                Item Total
                            </Text>

                            <Text
                                style={
                                    styles.billValue
                                }
                            >
                                ₹{itemTotal}
                            </Text>
                        </View>

                        <View style={styles.billRow}>
                            <Text
                                style={
                                    styles.billLabel
                                }
                            >
                                Delivery Fee
                            </Text>

                            <Text
                                style={[
                                    styles.billValue,
                                    !deliveryFee &&
                                        styles.freeText,
                                ]}
                            >
                                {deliveryFee
                                    ? `₹${deliveryFee}`
                                    : "FREE"}
                            </Text>
                        </View>

                        <View style={styles.billRow}>
                            <Text
                                style={
                                    styles.billLabel
                                }
                            >
                                GST & Charges
                            </Text>

                            <Text
                                style={
                                    styles.billValue
                                }
                            >
                                ₹{tax}
                            </Text>
                        </View>

                        <View style={styles.separator} />

                        <View style={styles.billRow}>

                            <Text
                                style={
                                    styles.totalLabel
                                }
                            >
                                To Pay
                            </Text>

                            <Text
                                style={
                                    styles.totalValue
                                }
                            >
                                ₹{amountToPay}
                            </Text>

                        </View>

                    </View>

                    <View
                        style={{
                            height: 110,
                        }}
                    />

                </>
            }
        />

        {/* Bottom Checkout */}

        <View style={styles.bottomBar}>

            <View>

                <Text
                    style={styles.bottomPriceLabel}
                >
                    Total
                </Text>

                <Text
                    style={styles.bottomPrice}
                >
                    ₹{amountToPay}
                </Text>

            </View>

            <Pressable
                style={styles.placeOrderButton}
                onPress={placeOrder}
            >

                <Text
                    style={styles.buttonText}
                >
                    Place Order
                </Text>

                <MaterialCommunityIcons
                    name="arrow-right"
                    size={20}
                    color="white"
                />

            </Pressable>

        </View>

    </View>
);
}
const styles = StyleSheet.create({

    super: {
        flex: 1,
        backgroundColor: "#F5F6FA",
    },

    /* ---------- Header ---------- */

    topBar: {
        flexDirection: "row",
        alignItems: "center",

        paddingHorizontal: 20,
        paddingTop: 22,
        paddingBottom: 18,

        backgroundColor: "white",

        borderBottomWidth: 1,
        borderBottomColor: "#F1F1F1",
    },

    backButton: {
        marginRight: 16,
    },

    restaurantName: {
        fontSize: 22,
        fontWeight: "700",
        color: "#222",
    },

    itemCount: {
        marginTop: 4,

        color: "#888",
        fontSize: 14,
    },

    /* ---------- Scroll ---------- */

    scrollContent: {
        paddingHorizontal: 18,
        paddingTop: 22,
        paddingBottom: 10,
    },

    sectionTitle: {
        fontSize: 24,
        fontWeight: "700",
        color: "#222",

        marginBottom: 18,
    },

    /* ---------- Cart Card ---------- */

    cartCard: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        paddingHorizontal: 18,
        paddingVertical: 18,

        marginBottom: 14,

        backgroundColor: "white",

        borderRadius: 22,

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 12,
        shadowOffset: {
            width: 0,
            height: 4,
        },

        elevation: 3,
    },

    itemInfo: {
        flex: 1,
        marginRight: 16,
    },

    itemNameLabel: {
        fontSize: 18,
        fontWeight: "600",
        color: "#2E2E2E",
    },

    itemPriceLabel: {
        marginTop: 8,

        fontSize: 16,
        fontWeight: "700",

        color: "#444",
    },

    /* ---------- Bill ---------- */

    billCard: {
        marginTop: 12,

        padding: 22,

        borderRadius: 22,

        backgroundColor: "white",

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 12,
        shadowOffset: {
            width: 0,
            height: 4,
        },

        elevation: 3,
    },

    billTitle: {
        fontSize: 20,
        fontWeight: "700",

        color: "#222",

        marginBottom: 22,
    },

    billRow: {
        flexDirection: "row",
        justifyContent: "space-between",

        alignItems: "center",

        marginBottom: 16,
    },

    billLabel: {
        fontSize: 15,
        color: "#666",
    },

    billValue: {
        fontSize: 16,
        fontWeight: "600",
        color: "#333",
    },

    freeText: {
        color: "#27AE60",
        fontWeight: "700",
    },

    separator: {
        height: 1,

        backgroundColor: "#ECECEC",

        marginVertical: 8,
    },

    totalLabel: {
        fontSize: 19,
        fontWeight: "700",

        color: "#222",
    },

    totalValue: {
        fontSize: 24,
        fontWeight: "700",

        color: "#111",
    },

    /* ---------- Bottom Bar ---------- */

    bottomBar: {
        position: "absolute",

        left: 0,
        right: 0,
        bottom: 0,

        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        paddingHorizontal: 20,
        paddingVertical: 16,

        backgroundColor: "white",

        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,

        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 15,
        shadowOffset: {
            width: 0,
            height: -3,
        },

        elevation: 15,
    },

    bottomPriceLabel: {
        fontSize: 13,
        color: "#888",
    },

    bottomPrice: {
        marginTop: 2,

        fontSize: 24,
        fontWeight: "700",

        color: "#222",
    },

    placeOrderButton: {
        flexDirection: "row",
        alignItems: "center",

        gap: 8,

        paddingHorizontal: 24,
        paddingVertical: 16,

        borderRadius: 18,

        backgroundColor: "#1F2937",
    },

    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "700",
    },

});