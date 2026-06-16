import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import firestore from '@react-native-firebase/firestore';



export default function RestaurantScreen({ route, navigation }) {
    // console.log(route.params.restaurantId)
    const [restaurantMenu, setRestaurantMenu] = useState();
    const [restaurantDetails, setRestaurantDetails] = useState(null);

    useEffect(() => {

            const fetchRestaurantDetails = async () => {
                        try {
                const data = await firestore().collection("restaurants").doc(route.params.restaurantId).get()

                console.log("use effect ran of rest")
                // const resData = data.map(doc => ({
                //     ...doc.data()
                // }))
                console.log("here goes the rest details : ", data.data())
                setRestaurantDetails(data.data())
            }
                catch (err) {
                console.log("DETAILS ERROR:", err);
            }
        }

        
        const fetchRestaurantMenu = async () => {
            const data = await firestore().collection("menuItems").where("restaurantId", "==", route.params.restaurantId).get()
            console.log("use effect ran")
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

    console.log(restaurantDetails)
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
                                        <Pressable style={styles.addButton}>
                                            <Text style={{ color: "#1ba672", fontWeight: 500, fontSize: 13 }}>
                                                ADD
                                            </Text>
                                        </Pressable>
                                    </View>
                                </View>
                            </View>
                        )}

                    />
                </View>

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