import { useEffect, useState } from "react";

import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    FlatList,
    Pressable,
} from "react-native";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

import StatusChip from "../components/StatusChip";

export default function OrderDetailsScreen({
    navigation,
    route,
}) {

    // const { order } = route.params;

    const [order, setOrder] = useState(null);

    useEffect(() => {

        async function loadOrder() {

            // TODO:
            // Fetch order from Firestore

            setOrder(dummyOrder);

        }

        loadOrder();

    }, []);


    function handlePrimaryAction() {

        // TODO:
        // Track Order
        // Reorder
        // View Restaurant

    }

    const dummyOrder = {

        orderId: "ORD001",

        restaurantName: "Burger King",

        orderedAt: "24 Jul 2026 • 7:30 PM",

        status: "preparing",

        orderedItems: [

            {
                id: "1",
                name: "Veg Burger",
                quantity: 2,
                price: 99,
            },

            {
                id: "2",
                name: "French Fries",
                quantity: 1,
                price: 79,
            },

            {
                id: "3",
                name: "Coke",
                quantity: 1,
                price: 40,
            },

        ],

        totalAmount: 409,

        deliveryAddress: {
            title: "Hostel",
            address: "NIT Durgapur, West Bengal",
        },

        paymentMethod: "Google Pay",

    };

    if (!order) {

        return null;

    }

    return (

        <SafeAreaView style={styles.container}>

            {/* Header */}

            <View style={styles.header}>

                <Pressable
                    onPress={() => navigation.goBack()}
                >
                    <MaterialCommunityIcons
                        name="arrow-left"
                        size={28}
                        color="#333"
                    />
                </Pressable>

                <Text style={styles.headerTitle}>
                    Order Details
                </Text>

            </View>

            <FlatList

                data={order.orderedItems}

                keyExtractor={(item) => item.id}

                showsVerticalScrollIndicator={false}

                contentContainerStyle={styles.scrollContent}

                ListHeaderComponent={

                    <>

                        {/* Status */}

                        <View style={styles.summaryCard}>

                            <View style={styles.summaryTop}>

                                <View>

                                    <Text style={styles.restaurantName}>
                                        {order.restaurantName}
                                    </Text>

                                    <Text style={styles.orderTime}>
                                        {order.orderedAt}
                                    </Text>

                                </View>

                                <StatusChip
                                    status={order.status}
                                />

                            </View>

                            <View style={styles.divider} />

                            <View style={styles.summaryRow}>

                                <View style={styles.summaryItem}>

                                    <Text style={styles.summaryLabel}>
                                        Order ID
                                    </Text>

                                    <Text style={styles.summaryValue}>
                                        {order.orderId}
                                    </Text>

                                </View>

                                <View style={styles.summaryItem}>

                                    <Text style={styles.summaryLabel}>
                                        Total
                                    </Text>

                                    <Text style={styles.summaryValue}>
                                        ₹{order.totalAmount}
                                    </Text>

                                </View>

                            </View>

                        </View>

                        {/* Ordered Items */}

                        <View style={styles.sectionCard}>

                            <Text style={styles.sectionTitle}>
                                Ordered Items
                            </Text>

                        </View>

                    </>

                }

                renderItem={({ item }) => (

                    <View style={styles.orderItemRow}>

                        <View>

                            <Text style={styles.itemName}>
                                {item.name}
                            </Text>

                            <Text style={styles.itemQuantity}>
                                Qty {item.quantity}
                            </Text>

                        </View>

                        <Text style={styles.itemPrice}>
                            ₹{item.price * item.quantity}
                        </Text>

                    </View>

                )}

                ListFooterComponent={
                    <>

                        {/* Bill Details */}

                        <View style={styles.sectionCard}>

                            <Text style={styles.sectionTitle}>
                                Bill Details
                            </Text>

                            <View style={styles.billRow}>
                                <Text style={styles.billLabel}>
                                    Total Paid
                                </Text>

                                <Text style={styles.billValue}>
                                    ₹{order.totalAmount}
                                </Text>
                            </View>

                        </View>

                        {/* Delivery Address */}

                        <View style={styles.sectionCard}>

                            <Text style={styles.sectionTitle}>
                                Delivery Address
                            </Text>

                            <View style={styles.addressRow}>

                                <MaterialCommunityIcons
                                    name="map-marker-outline"
                                    size={22}
                                    color="#666"
                                />

                                <View style={styles.addressInfo}>

                                    <Text style={styles.addressTitle}>
                                        {order.deliveryAddress.title}
                                    </Text>

                                    <Text style={styles.addressText}>
                                        {order.deliveryAddress.address}
                                    </Text>

                                </View>

                            </View>

                        </View>

                        {/* Payment */}

                        <View style={styles.sectionCard}>

                            <Text style={styles.sectionTitle}>
                                Payment
                            </Text>

                            <View style={styles.billRow}>

                                <Text style={styles.billLabel}>
                                    Payment Method
                                </Text>

                                <Text style={styles.billValue}>
                                    {order.paymentMethod}
                                </Text>

                            </View>

                        </View>

                        <View style={{ height: 110 }} />

                    </>
                }

            />

        </SafeAreaView>

    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#FFF8F2",
    },

    /* ================= HEADER ================= */

    header: {
        flexDirection: "row",
        alignItems: "center",

        backgroundColor: "#D97706",

        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 22,

        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },

    headerTitle: {
        marginLeft: 18,

        color: "#FFF",

        fontSize: 23,
        fontWeight: "700",
    },

    /* ================= SCROLL ================= */

    scrollContent: {
        padding: 18,
        paddingBottom: 120,
    },

    /* ================= SUMMARY CARD ================= */

    summaryCard: {

        backgroundColor: "#FFF5EA",

        borderWidth: 1,
        borderColor: "#FFE1BF",

        borderRadius: 22,

        padding: 20,

        marginBottom: 18,

        elevation: 2,

        shadowColor: "#D97706",
        shadowOpacity: 0.12,
        shadowRadius: 12,
        shadowOffset: {
            width: 0,
            height: 4,
        },
    },

    summaryTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    restaurantInfo: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    restaurantIcon: {

        width: 56,
        height: 56,

        borderRadius: 28,

        backgroundColor: "#FFF0E0",

        justifyContent: "center",
        alignItems: "center",

        marginRight: 14,
    },

    restaurantName: {
        fontSize: 21,
        fontWeight: "700",

        color: "#222",
    },

    orderTime: {
        marginTop: 4,

        color: "#8A8A8A",

        fontSize: 14,
    },

    divider: {
        height: 1,

        backgroundColor: "#FFE4C9",

        marginVertical: 18,
    },

    summaryRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },

    summaryItem: {
        flex: 1,
    },

    summaryLabel: {
        color: "#999",
        fontSize: 13,
    },

    summaryValue: {
        marginTop: 4,

        color: "#D97706",

        fontWeight: "700",

        fontSize: 17,
    },

    /* ================= COMMON SECTION CARD ================= */

    sectionCard: {

        backgroundColor: "#FFF",

        borderRadius: 20,

        padding: 18,

        marginBottom: 18,

        elevation: 2,

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 3,
        },
    },

    sectionTitle: {

        fontSize: 18,

        fontWeight: "700",

        color: "#D97706",

        marginBottom: 16,
    },

    /* ================= ITEMS ================= */

    orderItemRow: {

        flexDirection: "row",

        justifyContent: "space-between",

        alignItems: "center",

        paddingVertical: 14,

        borderBottomWidth: 1,

        borderBottomColor: "#F3F3F3",
    },

    itemName: {
        fontSize: 16,
        fontWeight: "600",

        color: "#303030",
    },

    itemQuantity: {

        marginTop: 4,

        fontSize: 13,

        color: "#888",
    },

    itemPrice: {

        color: "#D97706",

        fontWeight: "700",

        fontSize: 16,
    },

    /* ================= BILL ================= */

    billRow: {

        flexDirection: "row",

        justifyContent: "space-between",

        paddingVertical: 8,
    },

    billLabel: {

        color: "#666",

        fontSize: 15,
    },

    billValue: {

        color: "#222",

        fontWeight: "700",

        fontSize: 16,
    },

    /* ================= ADDRESS ================= */

    addressRow: {

        flexDirection: "row",

        alignItems: "flex-start",
    },

    addressInfo: {

        marginLeft: 14,

        flex: 1,
    },

    addressTitle: {

        color: "#333",

        fontSize: 16,

        fontWeight: "600",
    },

    addressText: {

        marginTop: 5,

        color: "#777",

        lineHeight: 21,
    },

    /* ================= BOTTOM BAR ================= */

    bottomBar: {

        position: "absolute",

        left: 0,
        right: 0,
        bottom: 0,

        paddingHorizontal: 18,
        paddingVertical: 16,

        backgroundColor: "#FFF",

        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,

        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 15,
        shadowOffset: {
            width: 0,
            height: -4,
        },

        elevation: 12,
    },

    primaryButton: {

        backgroundColor: "#D97706",

        borderRadius: 18,

        paddingVertical: 16,

        alignItems: "center",

        shadowColor: "#D97706",
        shadowOpacity: 0.35,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: 5,
        },

        elevation: 8,
    },

    primaryButtonText: {

        color: "#FFF",

        fontWeight: "700",

        fontSize: 17,
    },

});