import React, { useContext, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    TextInput,
    Pressable,
    Image,
} from "react-native";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import DateTimePicker from "@react-native-community/datetimepicker";
import {
    DateTimePickerAndroid,
} from "@react-native-community/datetimepicker";
import { UserContext } from "../context/UserContext";

import firestore from '@react-native-firebase/firestore';


export default function OwnerRegistrationScreen({ navigation }) {

    const { appUser, setAppUser } = useContext(UserContext);

    const placeholderImages = [
        "https://picsum.photos/600/400?random=1",
        "https://picsum.photos/600/400?random=2",
        "https://picsum.photos/600/400?random=3",
        "https://picsum.photos/600/400?random=4",
        "https://picsum.photos/600/400?random=5",
    ];

    const [restaurant, setRestaurant] = useState({
        imageUrl: "",

        restaurantName: "",

        ownerName: "",

        phone: "",

        address: "",

        cuisines: [],

        openingTime: 0,

        closingTime: 0,
    });

    const [buttonDisabled, setButtonDisabled] = useState(false);

    const handleImagePress = () => {

        const randomImage =
            placeholderImages[
            Math.floor(Math.random() * placeholderImages.length)
            ];

        setRestaurant(prev => ({
            ...prev,
            imageUrl: randomImage,
        }));

    };

    const validateRestaurant = () => {

        if (!restaurant.imageUrl)
            return "Please choose a restaurant image.";

        if (!restaurant.restaurantName.trim())
            return "Restaurant name is required.";

        if (!restaurant.ownerName.trim())
            return "Owner name is required.";

        if (!restaurant.phone.trim())
            return "Phone number is required.";

        if (!restaurant.address.trim())
            return "Restaurant address is required.";

        if (restaurant.cuisines.length === 0)
            return "Select at least one cuisine.";

        if (!restaurant.openingTime)
            return "Select opening time.";

        if (!restaurant.closingTime)
            return "Select closing time.";

        return null;

    };

    const handleRegister = async () => {

        const error = validateRestaurant();

        if (error) {

            // TODO:
            // Toast

            console.log(error);

            return;

        }

        try {
            setButtonDisabled(true);

            const ownerId = appUser.userId;

            console.log("ran till 0")
            const restaurantRef =
                firestore()
                    .collection("restaurants")
                    .doc();

            console.log("ran till 1")

            await restaurantRef.set({

                restaurantId: restaurantRef.id,

                ownerId: appUser.userId,

                name:
                    restaurant.restaurantName,

                ownerName:
                    restaurant.ownerName,

                imageUrl:
                    restaurant.imageUrl,

                phoneNUmber:
                    restaurant.phone,

                address:
                    restaurant.address,

                cuisines:
                    restaurant.cuisines,

                isOpen: true,

                openingTime:
                    restaurant.openingTime,

                closingTime:
                    restaurant.closingTime,

                rating: 0,

                createdAt:
                    firestore.FieldValue.serverTimestamp(),

            });

            console.log("ran till 2")
            await firestore()
                .collection("users")
                .doc(ownerId)
                .update({
                    role: "owner",
                });

            setAppUser(prevUser => {
                return {...prevUser, role: "owner"}
            })

            console.log("Restaurant Registered");
            // navigation.navigate("OwnerDashboard");
            navigation.pop();

            // TODO:
            // Navigate

        }

        catch (err) {
            setButtonDisabled(false);
            console.log(err);


        }

    };

    const handleCuisinePress = (cuisine) => {

        setRestaurant((prev) => {

            const alreadySelected =
                prev.cuisines.includes(cuisine);

            return {

                ...prev,

                cuisines: alreadySelected
                    ? prev.cuisines.filter(
                        (item) => item !== cuisine
                    )
                    : [...prev.cuisines, cuisine],

            };

        });

    };

    const handleOpeningTimeChange = (event, selectedDate) => {
        if (event.type === "dismissed")
            return;

        // console.log(selectedDate.getHours(), selectedDate.getMinutes());
        const minutesSinceMidnight = (selectedDate.getHours() * 60) + selectedDate.getMinutes();
        setRestaurant((prevRestaurant) => {
            return {
                ...prevRestaurant,
                openingTime: minutesSinceMidnight
            }

        });
    }
    const handleClosingTimeChange = (event, selectedDate) => {
        if (event.type === "dismissed")
            return;

        // console.log(selectedDate.getHours(), selectedDate.getMinutes());
        const minutesSinceMidnight = (selectedDate.getHours() * 60) + selectedDate.getMinutes();
        setRestaurant((prevRestaurant) => {
            return {
                ...prevRestaurant,
                closingTime: minutesSinceMidnight
            }

        });
    }

    const handleOpeningTime = () => {

        DateTimePickerAndroid.open({

            value: new Date(),

            mode: "time",

            is24Hour: false,

            onChange: handleOpeningTimeChange,

        });

    };

    const handleClosingTime = () => {

        // Time Picker
        DateTimePickerAndroid.open({

            value: new Date(),

            mode: "time",

            is24Hour: false,

            onChange: handleClosingTimeChange,

        });

    };



    const cuisineOptions = [
        "North Indian",
        "South Indian",
        "Chinese",
        "Italian",
        "Fast Food",
        "Cafe",
        "Bakery",
        "Desserts",
        "Beverages",
    ];

    console.log(restaurant)

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >

                {/* Header */}
                <Text style={styles.header}>
                    Register Restaurant
                </Text>

                <Text style={styles.subHeader}>
                    Become a restaurant partner and start receiving orders.
                </Text>

                {/* Restaurant Image */}

                <Text style={styles.label}>
                    Restaurant Image
                </Text>

                <Pressable
                    style={styles.imageContainer}
                    onPress={handleImagePress}
                >
                    {
                        restaurant.imageUrl ? (
                            <Image
                                source={{ uri: restaurant.imageUrl }}
                                style={styles.image}
                            />
                        ) : (
                            <>
                                <MaterialCommunityIcons
                                    name="camera-plus-outline"
                                    size={44}
                                    color="#FC8019"
                                />

                                <Text style={styles.imageText}>
                                    Upload Restaurant Image
                                </Text>
                            </>
                        )
                    }
                </Pressable>

                {/* Restaurant Name */}

                <Text style={styles.label}>
                    Restaurant Name
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Restaurant Name"
                    value={restaurant.restaurantName}
                    onChangeText={(text) =>
                        setRestaurant({
                            ...restaurant,
                            restaurantName: text,
                        })
                    }
                />

                {/* Owner Name */}

                <Text style={styles.label}>
                    Owner Name
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Owner Name"
                    value={restaurant.ownerName}
                    onChangeText={(text) =>
                        setRestaurant({
                            ...restaurant,
                            ownerName: text,
                        })
                    }
                />

                {/* Phone */}

                <Text style={styles.label}>
                    Phone Number
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Phone Number"
                    keyboardType="phone-pad"
                    value={restaurant.phone}
                    onChangeText={(text) =>
                        setRestaurant({
                            ...restaurant,
                            phone: text,
                        })
                    }
                />

                {/* Address */}

                <Text style={styles.label}>
                    Restaurant Address
                </Text>

                <TextInput
                    style={[styles.input, styles.addressInput]}
                    multiline
                    placeholder="Restaurant Address"
                    value={restaurant.address}
                    onChangeText={(text) =>
                        setRestaurant({
                            ...restaurant,
                            address: text,
                        })
                    }
                />

                {/* Cuisine */}

                <Text style={styles.label}>
                    Cuisine
                </Text>

                <View style={styles.cuisineContainer}>
                    {
                        cuisineOptions.map((item) => {

                            const selected =
                                restaurant.cuisines.includes(item);

                            return (
                                <Pressable
                                    key={item}
                                    style={[
                                        styles.cuisineChip,
                                        selected &&
                                        styles.selectedCuisineChip,
                                    ]}
                                    onPress={() =>
                                        handleCuisinePress(item)
                                    }
                                >
                                    <Text
                                        style={[
                                            styles.cuisineText,
                                            selected &&
                                            styles.selectedCuisineText,
                                        ]}
                                    >
                                        {item}
                                    </Text>
                                </Pressable>
                            );

                        })
                    }
                </View>

                {/* Timings */}

                <View style={styles.timeRow}>

                    <Pressable
                        style={styles.timeButton}
                        onPress={handleOpeningTime}
                    >
                        <Text style={styles.timeTitle}>
                            Opening Time
                        </Text>

                        <Text style={styles.timeValue}>
                            {(restaurant.openingTime != 0) ? `${Math.floor(restaurant.openingTime / 60)}:${restaurant.openingTime % 60}` : "Select"}
                        </Text>
                    </Pressable>

                    <Pressable
                        style={styles.timeButton}
                        onPress={handleClosingTime}
                    >
                        <Text style={styles.timeTitle}>
                            Closing Time
                        </Text>

                        <Text style={styles.timeValue}>
                            {(restaurant.closingTime != 0) ? `${Math.floor(restaurant.closingTime / 60)}:${restaurant.closingTime % 60}` : "Select"}
                        </Text>
                    </Pressable>

                </View>

                {/* Register */}

                <Pressable
                    style={[
                        styles.registerButton,
                        buttonDisabled && styles.disabledButton,
                    ]}
                    onPress={handleRegister}
                    disabled={buttonDisabled}
                >
                    <Text style={styles.registerText}>
                        Register Restaurant
                    </Text>
                </Pressable>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F7F7F7",
        paddingHorizontal: 5,
        paddingVertical: 12,
    },

    contentContainer: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 40,
    },

    header: {
        fontSize: 30,
        fontWeight: "700",
        color: "#222",
    },

    subHeader: {
        marginTop: 6,
        marginBottom: 28,

        fontSize: 15,
        color: "#666",
        lineHeight: 22,
    },

    label: {
        marginBottom: 10,
        marginTop: 18,

        fontSize: 16,
        fontWeight: "600",
        color: "#333",
    },

    imageContainer: {
        height: 180,

        justifyContent: "center",
        alignItems: "center",

        backgroundColor: "white",

        borderRadius: 18,

        overflow: "hidden",

        elevation: 2,
    },

    image: {
        width: "100%",
        height: "100%",
    },

    imageText: {
        marginTop: 10,

        fontSize: 15,
        fontWeight: "600",

        color: "#FC8019",
    },

    input: {
        height: 56,

        paddingHorizontal: 16,

        backgroundColor: "white",

        borderRadius: 14,

        fontSize: 15,

        elevation: 2,
    },

    addressInput: {
        height: 110,

        paddingTop: 14,

        textAlignVertical: "top",
    },

    cuisineContainer: {
        flexDirection: "row",
        flexWrap: "wrap",

        gap: 10,
    },

    cuisineChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,

        borderRadius: 20,

        backgroundColor: "white",

        elevation: 1,
    },

    selectedCuisineChip: {
        backgroundColor: "#FC8019",
    },

    cuisineText: {
        fontWeight: "600",
        color: "#444",
    },

    selectedCuisineText: {
        color: "white",
    },

    timeRow: {
        flexDirection: "row",

        justifyContent: "space-between",

        marginTop: 28,
    },

    timeButton: {
        width: "48%",

        paddingVertical: 16,

        paddingHorizontal: 16,

        backgroundColor: "white",

        borderRadius: 14,

        elevation: 2,
    },

    timeTitle: {
        fontSize: 13,
        color: "#777",
    },

    timeValue: {
        marginTop: 8,

        fontSize: 16,
        fontWeight: "600",

        color: "#222",
    },

    registerButton: {
        marginTop: 36,

        height: 56,

        justifyContent: "center",
        alignItems: "center",

        borderRadius: 14,

        backgroundColor: "#FC8019",

        elevation: 3,
    },

    registerText: {
        color: "white",

        fontSize: 17,

        fontWeight: "700",
    },
    disabledButton: {
        opacity: 0.5,
    }

});