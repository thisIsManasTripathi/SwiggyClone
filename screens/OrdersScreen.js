import React, { useContext, useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    FlatList,
    Pressable,
    TextInput,
} from "react-native";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

import firestore from '@react-native-firebase/firestore';

import OrderCard from "../components/OrderCard";
import StatusChip from "../components/StatusChip";
import { RestaurantContext } from "../context/RestaurantContext";

export default function OrdersScreen({ navigation }) {

    const { appRestaurant } = useContext(RestaurantContext)


    const [orders, setOrders] = useState([]);

    const [searchQuery, setSearchQuery] = useState("");

    const [selectedFilter, setSelectedFilter] = useState("All");

    const filters = [
        "All",
        "Active",
        "Completed",
        "Cancelled",
        "Rejected"
    ];

    const orderStatuses = [
        "placed",
        "accepted",
        "preparing",
        "ready",
        "delivered",
    ];

    useEffect(() => {
        const fetchOrders = async () => {
            if (!appRestaurant) return;

            try {
                // console.log("fetch orders se ran")
                let ordersToday = [];

                const date = new Date();
                const dayStart = new Date(date.getFullYear(), date.getMonth(), date.getDay());
                const dayEnd = new Date(date.getFullYear(), date.getMonth(), date.getDay() + 1);

                // console.log("fetch orders se ran1")
                const allOrders = await firestore()
                    .collection("orders")
                    .where("restaurantId", "==", appRestaurant.restaurantId)
                    // .where("orderedAt", ">=", firestore.Timestamp.fromDate(dayStart))
                    // .where("orderedAt", "<", firestore.Timestamp.fromDate(dayEnd))
                    .get();

                // console.log("fetch orders se ran2")
                allOrders.forEach(order => ordersToday.push({ ...order.data(), orderId: order.id }));
                setOrders(ordersToday);
                // console.log("fetch orders se ran3")
            } catch (err) {
                console.log(err);
            }
        };

        fetchOrders();

    }, [])

    const renderOrder = ({ item }) => (

        <OrderCard
            order={item}
            onPress={() => handleOrderPress(item)}
            // onNextStatus={() => console.log(item)}
            onNextStatus={() => handleNextStatus(item)}
            onCancel={() => handleCancelOrder(item)}
        />

    );

    const handleSearch = (text) => {

        setSearchQuery(text);

        // TODO:
        // Filter orders

    };

    const handleFilterChange = (filter) => {

        setSelectedFilter(filter);

        // TODO:
        // Apply filter

    };

    const handleCancelOrder = async (order) => {

        // TODO:
        // Confirmation Dialog

        // Update Firestore
        await firestore().collection("orders")
            .doc(order.orderId)
            .set({
                ...order,
                "status": "rejected"
            });
        let idx;
        for (const [index, orderIter] of orders.entries()) {
            if (order.orderId == orderIter.orderId) {
                idx = index;
                break;
            }
        }
        setOrders(prevOrders => {
            let newOrders = [...prevOrders];
            newOrders[idx] = { ...order, status: "rejected" };
            return newOrders;
        })

    };

    const handleOrderPress = (order) => {

        // TODO:
        // Navigate to Order Details

    };

    const handleSearchIconPress = () => {

        // Optional

    };

    const handleNextStatus = async (order) => {
        const currOrderStatusIdx = orderStatuses.indexOf(order.status);
        const nextStatus = orderStatuses[currOrderStatusIdx+1];

        await firestore().collection("orders")
            .doc(order.orderId)
            .set({
                ...order,
                "status": nextStatus
            });

        let idx;
        for (const [index, orderIter] of orders.entries()) {
            if (order.orderId == orderIter.orderId) {
                idx = index;
                break;
            }
        }
        setOrders(prevOrders => {
            let newOrders = [...prevOrders];
            newOrders[idx] = { ...order, status: nextStatus };
            return newOrders;
        })

    }

    
    const filteredOrders = (orders.length==0)?[]:orders.filter((order) => {
        const matchesSearch =
            order.customerName
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||

            order.orderId.includes(searchQuery);

        if (selectedFilter === "All")
            return matchesSearch;

        if (selectedFilter === "Active")
            return (
                matchesSearch &&
                ["placed", "accepted", "preparing", "ready"].includes(
                    order.status
                )
            );

        if (selectedFilter === "Completed")
            return (
                matchesSearch &&
                order.status === "delivered"
            );

        if (selectedFilter === "Cancelled")
            return (
                matchesSearch &&
                order.status === "cancelled"
            );

        if (selectedFilter === "Rejected")
            return (
                matchesSearch &&
                order.status === "rejected"
            );

        return matchesSearch;

    });

    console.log(orders)

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>
                    Orders
                </Text>

            </View>

            {/* Search */}
            <View style={styles.searchContainer}>
                <MaterialCommunityIcons
                    name="magnify"
                    size={20}
                    color="#777"
                />

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search by Order ID or Customer"
                    value={searchQuery}
                    onChangeText={handleSearch}
                />
            </View>

            {/* Filter Chips */}
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={filters}
                keyExtractor={(item) => item}
                contentContainerStyle={styles.filterContainer}
                renderItem={({ item }) => (
                    <StatusChip
                        title={item}
                        selected={selectedFilter === item}
                        onPress={() => handleFilterChange(item)}
                    />
                )}
            />

            {/* Orders */}
            <FlatList
                data={filteredOrders}
                keyExtractor={(item) => item.id}
                renderItem={renderOrder}
                // style={{backgroundColor: "green", flexGrow:1}}
                contentContainerStyle={styles.listContainer}
                // ListEmptyComponent={}
                    // <View style={styles.emptyContainer}>
                    //     <MaterialCommunityIcons
                    //         name="clipboard-text-outline"
                    //         size={64}
                    //         color="#BBBBBB"
                    //     />

                    //     <Text style={styles.emptyTitle}>
                    //         No Orders Found
                    //     </Text>

                    //     <Text style={styles.emptySubtitle}>
                    //         Orders matching your search or filter
                    //         will appear here.
                    //     </Text>
                    // </View>
                // }
            />
        </SafeAreaView>
    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F7F7F7",
        justifyContent: "flex-start",
        // alignItemsa: "flex-start",
        // gap: 5
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        paddingHorizontal: 20,
        paddingTop: 18,
        paddingBottom: 12,
    },

    headerTitle: {
        fontSize: 28,
        fontWeight: "700",
        color: "#222",
    },

    searchButton: {
        width: 42,
        height: 42,

        justifyContent: "center",
        alignItems: "center",

        borderRadius: 21,
        backgroundColor: "white",

        elevation: 2,
    },

    searchContainer: {
        flexDirection: "row",
        alignItems: "center",

        marginHorizontal: 20,
        marginBottom: 15,

        paddingHorizontal: 15,
        height: "7%",

        borderRadius: 14,
        backgroundColor: "white",
    },

    searchInput: {
        flex: 1,
        marginLeft: 10,
        fontSize: 15,
    },

    filterContainer: {
        paddingHorizontal: 20,
        paddingBottom: 10,
        gap: 10,
        height: 50,
        // minHeight: ,
        // backgroundColor: "blue"
        marginBottom: 20
    },
    
    listContainer: {
        // backgroundColor: "blue",
        paddingHorizontal: 20,
        paddingBottom: 20,
        flexGrow: 1,
        
        // justifyContent: "flex-start",
        // alignItems: "flex-start"
    },

    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "red"
        // marginTop: 80,
    },

    emptyTitle: {
        marginTop: 16,
        fontSize: 20,
        fontWeight: "600",
        color: "#333",
    },

    emptySubtitle: {
        marginTop: 8,
        textAlign: "center",
        color: "#777",
        paddingHorizontal: 40,
        lineHeight: 20,
    },

});