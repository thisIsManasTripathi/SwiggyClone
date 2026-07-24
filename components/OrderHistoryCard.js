import { Pressable, StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

import StatusChip from "./StatusChip";

export default function OrderHistoryCard({
    order,
    onPress,
}) {

    return (

        <Pressable
            style={styles.card}
            onPress={onPress}
        >

            <View style={styles.topRow}>

                <View style={styles.restaurantSection}>

                    <MaterialCommunityIcons
                        name="storefront-outline"
                        size={28}
                        color="#444"
                    />

                    <View style={styles.restaurantInfo}>

                        <Text
                            style={styles.restaurantName}
                            numberOfLines={1}
                        >
                            {order.restaurantName}
                        </Text>

                        <Text style={styles.orderTime}>
                            {order.orderedAt}
                        </Text>

                    </View>

                </View>

                <MaterialCommunityIcons
                    name="chevron-right"
                    size={24}
                    color="#B0B0B0"
                />

            </View>

            <View style={styles.divider} />

            <View style={styles.bottomRow}>

                <Text style={styles.summaryText}>
                    {order.itemCount} {order.itemCount === 1 ? "Item" : "Items"}
                    {" • "}
                    ₹{order.total}
                </Text>

                <StatusChip status={order.status} />

            </View>

        </Pressable>

    );

}

const styles = StyleSheet.create({

    card: {
        backgroundColor: "#FFF",

        borderRadius: 18,

        paddingHorizontal: 18,
        paddingVertical: 18,

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: 4,
        },

        elevation: 3,
    },

    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    restaurantSection: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    restaurantInfo: {
        marginLeft: 14,
        flex: 1,
    },

    restaurantName: {
        fontSize: 18,
        fontWeight: "600",
        color: "#222",
    },

    orderTime: {
        marginTop: 4,
        color: "#888",
        fontSize: 14,
    },

    divider: {
        height: 1,
        backgroundColor: "#EFEFEF",
        marginVertical: 16,
    },

    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    summaryText: {
        fontSize: 15,
        color: "#555",
        fontWeight: "500",
    },

});