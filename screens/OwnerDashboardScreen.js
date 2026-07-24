import { useState, useEffect, useContext } from 'react';
import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import firestore from '@react-native-firebase/firestore';

import { UserContext } from '../context/UserContext';
import { RestaurantContext } from '../context/RestaurantContext';
import { addFields } from '../db/dbModifier';

export default function OwnerDashBoardScreen({ navigation }) {
    const [monthlyAnalytics, setMonthlyAnalytics] = useState([]);
    const { appUser } = useContext(UserContext);
    const { appRestaurant } = useContext(RestaurantContext);

    useEffect(() => {
        const loadAnalytics = async () => {
            if (!appRestaurant) return;

            try {
                const ordersThisMonth = [];

                const date = new Date();
                const monthStart = new Date(date.getFullYear(), date.getMonth(), 1);
                const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 1);

                const allOrders = await firestore()
                    .collection("orders")
                    .where("restaurantId", "==", appRestaurant.restaurantId)
                    .where("orderedAt", ">=", firestore.Timestamp.fromDate(monthStart))
                    .where("orderedAt", "<", firestore.Timestamp.fromDate(monthEnd))
                    .get();

                allOrders.forEach(order => ordersThisMonth.push(order.data()));
                setMonthlyAnalytics(ordersThisMonth);
            } catch (err) {
                console.log(err);
            }
        };

        loadAnalytics();
    }, [appRestaurant]);

    function totalSales() {
        return monthlyAnalytics.reduce((sum, order) => sum + order.orderPrice, 0);
    }

    if (!appRestaurant) return <Text>Loading...</Text>;

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
            <Text style={styles.title}>Owner Dashboard</Text>
            <Text style={styles.subtitle}>{appRestaurant.restaurantName}</Text>

            <View style={styles.analyticsCard}>
                <Text style={styles.analyticsHeading}>This Month</Text>

                <Text style={styles.revenue}>₹{totalSales()}</Text>
                <Text style={styles.revenueLabel}>Total Revenue</Text>

                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>{monthlyAnalytics.length}</Text>
                        <Text style={styles.statLabel}>Orders</Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>
                            ₹{monthlyAnalytics.length ? Math.round(totalSales() / monthlyAnalytics.length) : 0}
                        </Text>
                        <Text style={styles.statLabel}>Avg Order</Text>
                    </View>

                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>--</Text>
                        <Text style={styles.statLabel}>Customers</Text>
                    </View>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Quick Actions</Text>

            <View style={styles.row}>
                <ActionCard icon="plus-box" title="Add Items" navScreen={"MenuEdit"}/>
                <ActionCard icon="store-edit" title="Restaurant Info" navScreen={"RestaurantDetails"}/>
            </View>

            <View style={styles.row}>
                <ActionCard icon="chart-box" title="Analytics" navScreen={"RestaurantDetails"}/>
                <ActionCard icon="order-bool-ascending-variant" title="Orders" navScreen={"Orders"}/>
            </View>

            <Pressable
                style={styles.profileButton}
                onPress={() => {navigation.navigate("Profile")}}
                // onPress={() => {addFields()}}
            >
                <MaterialCommunityIcons name="account-circle" size={22} color="#FC8019" />
                <Text style={styles.profileText}>Profile</Text>
            </Pressable>
        </ScrollView>
    );
}

function ActionCard({ icon, title, navScreen }) {
    const navigation = useNavigation();
    return (
        <Pressable style={styles.actionCard} onPress={()=>{navigation.navigate(navScreen)}} >
            <View style={styles.iconCircle}>
                <MaterialCommunityIcons name={icon} size={28} color="#FC8019" />
            </View>
            <Text style={styles.actionText}>{title}</Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F6F6F8",
        padding: 18,
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
    },
    subtitle: {
        color: "#666",
        marginBottom: 20,
    },
    analyticsCard: {
        backgroundColor: "#fff",
        borderRadius: 18,
        padding: 20,
        elevation: 3,
    },
    analyticsHeading: {
        color: "#777",
        marginBottom: 10,
    },
    revenue: {
        fontSize: 38,
        fontWeight: "800",
        color: "#FC8019",
    },
    revenueLabel: {
        color: "#666",
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        gap: 10,
    },
    statCard: {
        flex: 1,
        backgroundColor: "#F7F7F7",
        borderRadius: 14,
        paddingVertical: 14,
        alignItems: "center",
    },
    statValue: {
        fontSize: 20,
        fontWeight: "700",
    },
    statLabel: {
        color: "#666",
        marginTop: 4,
    },
    sectionTitle: {
        marginTop: 25,
        marginBottom: 15,
        fontSize: 22,
        fontWeight: "700",
    },
    row: {
        flexDirection: "row",
        gap: 12,
        marginBottom: 12,
    },
    actionCard: {
        flex: 1,
        backgroundColor: "#fff",
        borderRadius: 18,
        paddingVertical: 22,
        alignItems: "center",
        elevation: 2,
    },
    iconCircle: {
        width: 54,
        height: 54,
        borderRadius: 27,
        backgroundColor: "#FFF1E7",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 12,
    },
    actionText: {
        textAlign: "center",
        fontWeight: "600",
    },
    profileButton: {
        marginTop: 18,
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 18,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        elevation: 2,
    },
    profileText: {
        fontWeight: "600",
        fontSize: 16,
    },
});