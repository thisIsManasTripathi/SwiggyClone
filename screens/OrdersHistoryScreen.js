import { useContext, useEffect, useState } from "react";
import {
    SafeAreaView,
    View,
    Text,
    FlatList,
    StyleSheet,
} from "react-native";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

import firestore from "@react-native-firebase/firestore";

import { UserContext } from "../context/UserContext";

import OrderHistoryCard from "../components/OrderHistoryCard";

export default function OrderHistoryScreen({ navigation }) {

    const { appUser } = useContext(UserContext);

    const [orders, setOrders] = useState([]);

    async function fetchOrders() {

        // TODO:
        // Fetch customer's orders from Firestore

    }

    function openOrder(order) {

        // TODO:
        // navigation.navigate("OrderDetailsScreen", { order });

    }

    useEffect(() => {

        fetchOrders();

    }, []);

    const dummyOrders = [

        {
            orderId: "ORD001",
            restaurantName: "Burger King",
            orderedAt: "Today • 7:30 PM",
            itemCount: 3,
            total: 469,
            status: "preparing",
        },

        {
            orderId: "ORD002",
            restaurantName: "Domino's",
            orderedAt: "Yesterday • 8:45 PM",
            itemCount: 2,
            total: 289,
            status: "delivered",
        },

        {
            orderId: "ORD003",
            restaurantName: "KFC",
            orderedAt: "18 Jul • 1:20 PM",
            itemCount: 5,
            total: 840,
            status: "cancelled",
        },

    ];

    useEffect(() => {

        // Remove later
        setOrders(dummyOrders);

    }, []);

    return (

        <SafeAreaView style={styles.container}>

            {/* Header */}

            <View style={styles.header}>

                <Text style={styles.headerTitle}>
                    My Orders
                </Text>

                <Text style={styles.headerSubtitle}>
                    View all your past and ongoing orders
                </Text>

            </View>

            {
                orders.length === 0 ?

                    <View style={styles.emptyContainer}>

                        <MaterialCommunityIcons
                            name="clipboard-text-outline"
                            size={80}
                            color="#BDBDBD"
                        />

                        <Text style={styles.emptyTitle}>
                            No Orders Yet
                        </Text>

                        <Text style={styles.emptySubtitle}>
                            Looks like you haven't ordered anything yet.
                        </Text>

                    </View>

                    :

                    <FlatList
                        data={orders}
                        keyExtractor={(item) => item.orderId}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.listContainer}

                        renderItem={({ item }) => (

                            <OrderHistoryCard
                                order={item}
                                onPress={() => openOrder(item)}
                            />

                        )}

                        ItemSeparatorComponent={() => (
                            <View style={{ height: 14 }} />
                        )}

                    />

            }

        </SafeAreaView>

    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F5F6FA",
    },

    /* ---------- Header ---------- */

    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 18,
        backgroundColor: "#FFFFFF",

        borderBottomWidth: 1,
        borderBottomColor: "#EFEFEF",
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: "700",
        color: "#222",
    },

    headerSubtitle: {
        marginTop: 6,
        fontSize: 14,
        color: "#777",
    },

    /* ---------- List ---------- */

    listContainer: {
        paddingHorizontal: 16,
        paddingVertical: 20,
        paddingBottom: 30,
    },

    /* ---------- Empty State ---------- */

    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 35,
    },

    emptyTitle: {
        marginTop: 20,
        fontSize: 24,
        fontWeight: "700",
        color: "#333",
    },

    emptySubtitle: {
        marginTop: 10,
        fontSize: 15,
        color: "#8A8A8A",
        textAlign: "center",
        lineHeight: 22,
    },

});