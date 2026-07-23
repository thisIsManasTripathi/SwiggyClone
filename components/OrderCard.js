import React from "react";
import {
    View,
    Text,
    Pressable,
    StyleSheet,
} from "react-native";

export default function OrderCard({
    order,
    onPress,
    onNextStatus,
    onCancel,
}) {

    console.log("order arg : ",order)

    const getStatusColor = () => {
        switch (order.status) {
            case "placed":
                return "#FB8C00";

            case "accepted":
                return "#1976D2";

            case "preparing":
                return "#F57C00";

            case "ready":
                return "#388E3C";

            case "delivered":
                return "#2E7D32";

            case "cancelled":
                return "#D32F2F";

            default:
                return "#757575";
        }
    };

    const getNextAction = () => {
        switch (order.status) {
            case "placed":
                return "Accept";

            case "accepted":
                return "Start Preparing";

            case "preparing":
                return "Mark Ready";

            case "ready":
                return "Mark Delivered";

            default:
                return null;
        }
    };

    const itemSummary = order.orderedItems
        .map(
            (item) =>
                `${item.quantity} × ${item.name}`
        )
        .join("\n");

    return (
        <Pressable
            style={styles.card}
            onPress={onPress}
        >
            {/* Accent */}
            <View
                style={[
                    styles.accent,
                    {
                        backgroundColor:
                            getStatusColor(),
                    },
                ]}
            />

            <View style={styles.content}>

                {/* Top Row */}
                <View style={styles.headerRow}>

                    <View>

                        <Text style={styles.orderId}>
                            Order #{order.orderId.slice(0,6)}
                        </Text>

                        <Text style={styles.customer}>
                            {order.customerName}
                        </Text>

                    </View>

                    <Text
                        style={[
                            styles.status,
                            {
                                color:
                                    getStatusColor(),
                            },
                        ]}
                    >
                        {order.status}
                    </Text>

                </View>

                {/* Items */}

                <Text style={styles.items}>
                    {itemSummary}
                </Text>

                {/* Bottom Info */}

                <View style={styles.infoRow}>

                    <Text style={styles.price}>
                        ₹{order.orderPrice}
                    </Text>

                    <Text style={styles.time}>
                        {order.createdAt}
                    </Text>

                </View>

                {/* Buttons */}

                {getNextAction() && (
                    <View style={styles.buttonRow}>

                        <Pressable
                            style={styles.cancelButton}
                            onPress={onCancel}
                        >
                            <Text
                                style={
                                    styles.cancelText
                                }
                            >
                                Cancel
                            </Text>
                        </Pressable>

                        <Pressable
                            style={styles.actionButton}
                            onPress={onNextStatus}
                        >
                            <Text
                                style={
                                    styles.actionText
                                }
                            >
                                {getNextAction()}
                            </Text>
                        </Pressable>

                    </View>
                )}

            </View>

        </Pressable>
    );

}

const styles = StyleSheet.create({

    card: {
        flexDirection: "row",

        backgroundColor: "white",

        borderRadius: 16,

        marginBottom: 15,

        overflow: "hidden",

        elevation: 2,
    },

    accent: {
        width: 6,
    },

    content: {
        flex: 1,
        padding: 16,
    },

    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },

    orderId: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",
    },

    customer: {
        marginTop: 4,
        color: "#666",
        fontSize: 14,
    },

    status: {
        fontWeight: "700",
        fontSize: 14,
    },

    items: {
        marginTop: 16,
        color: "#444",
        lineHeight: 22,
    },

    infoRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        marginTop: 18,
    },

    price: {
        fontSize: 20,
        fontWeight: "700",
        color: "#222",
    },

    time: {
        color: "#777",
    },

    buttonRow: {
        flexDirection: "row",
        justifyContent: "flex-end",

        marginTop: 20,

        gap: 10,
    },

    cancelButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,

        borderRadius: 10,

        backgroundColor: "#F2F2F2",
    },

    cancelText: {
        fontWeight: "600",
        color: "#444",
    },

    actionButton: {
        paddingHorizontal: 18,
        paddingVertical: 10,

        borderRadius: 10,

        backgroundColor: "#FC8019",
    },

    actionText: {
        color: "white",
        fontWeight: "700",
    },

});