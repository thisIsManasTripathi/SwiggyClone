import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image, ToastAndroid } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import firestore from '@react-native-firebase/firestore';

import { useContext } from "react";
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';
import AdvanceAddButton from '../components/AdvanceAddButton';
import { RestaurantContext } from '../context/RestaurantContext';
import { cosineDistance } from '@react-native-firebase/app/dist/module/internal/web/firebaseFirestorePipelines';


export default function OwnerDashBoardScreen({ route, navigation }) {
    const [loading, setLoading] = useState(true);
    const [monthlyAnalytics, setMonthlyAnalytics] = useState([]);
    const { appUser } = useContext(UserContext);
    const { appRestaurant } = useContext(RestaurantContext);

    useEffect(() => {
        const loadAnalytics = async () => {
            // console.log("la ue ran")
            if (!appRestaurant) return;
            try {
                let ordersThisMonth = [];

                const date = new Date();
                const monthStart = new Date(date.getFullYear(), date.getMonth(), 1)
                const monthEnd = new Date(date.getFullYear(), date.getMonth() + 1, 1);

                const allOrders = await firestore().collection("orders")
                    .where('restaurantId', '==', appRestaurant.restaurantId)
                    .where('orderedAt', '>=', firestore.Timestamp.fromDate(monthStart))
                    .where('orderedAt', '<', firestore.Timestamp.fromDate(monthEnd))
                    .get();
                // console.log("lalala : ",allOrders.data())
                allOrders.forEach(order => {
                    console.log(order.data())
                    ordersThisMonth.push(order.data());
                });
                setMonthlyAnalytics(ordersThisMonth);

            } catch (err) {
                console.log(err);
            }

        }
        loadAnalytics();

    }, [appRestaurant]);

    function totalSales() {
        let sum = 0;
        for (const order of monthlyAnalytics) {
            sum += order.orderPrice;
        }
        return sum;
    }

    console.log("app restaurant : ", appRestaurant)

    if (!appRestaurant) {
        return (
            <Text>Loading...</Text>
        )
    };
    return (
        <View style={styles.super}>
            <View style={styles.highlightsBoard}>
                <View style={styles.mainHighlight}>
                    <Text style={{fontWeight: 900, fontSize:30}}>
                        ₹ {totalSales()}
                    </Text>
                </View>
                <View style={styles.sideHighlight}>
                    <View style={styles.sideHighlightEntry}>
                        <Text style={{fontWeight: 600, fontSize: 18}}>{monthlyAnalytics.length}</Text>
                        <Text style={{fontWeight: 500, fontSize: 14}}>Orders Placed</Text>
                    </View>
                    <View style={styles.sideHighlightEntry}>
                        <Text style={{fontWeight: 500, fontSize: 14}}></Text>
                        <Text></Text>
                    </View>
                    <View style={styles.sideHighlightEntry}>
                        <Text style={{fontWeight: 500, fontSize: 14}}></Text>
                        <Text></Text>
                    </View>
                </View>
            </View>

            <View style={styles.optionBoard}>

                <View style={styles.rows}>
                    <Pressable onPress={console.log} style={[styles.optionButtons,]}>
                        <MaterialCommunityIcons name="star" size={15} color="#fff" />
                        <Text>
                            Add Items
                        </Text>
                    </Pressable>
                    <Pressable onPress={console.log} style={[styles.optionButtons,]}>
                        <MaterialCommunityIcons name="star" size={15} color="#fff" />
                        <Text>
                            Update Restaurant Info
                        </Text>
                    </Pressable>
                </View>

                <View style={styles.rows}>
                    <Pressable onPress={console.log} style={[styles.optionButtons,]}>
                        <MaterialCommunityIcons name="star" size={15} color="#fff" />
                        <Text>
                            View Detailed Analytics
                        </Text>
                    </Pressable>
                    <Pressable onPress={console.log} style={[styles.optionButtons,]}>
                        <MaterialCommunityIcons name="star" size={15} color="#fff" />
                        <Text>
                            More Settings
                        </Text>
                    </Pressable>
                </View>
                <Pressable onPress={() => { navigation.navigate("Profile") }} style={[styles.optionButtons,]}>
                    <MaterialCommunityIcons name="star" size={15} color="#fff" />
                    <Text>
                        Profile
                    </Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    super: {
        flex: 1,
        paddingVertical: 15,
        paddingHorizontal: 10,
        backgroundColor: "#f0f0f5",
        alignItems: "center"
    },
    highlightsBoard: {
        // flex:1 ,
        backgroundColor: "#fff",
        width: "80%",
        flexDirection: "row",
        padding: 15,
        borderRadius: 16
    },
    mainHighlight: {
        width: "60%",
        justifyContent: "center",
        alignItems: "center"
    },
    rows: {
        flexDirection: "row",
    },
    optionButtons: {
        backgroundColor: "#dd4600",
        borderRadius: 10,
        flexWrap: "wrap"
    }
})