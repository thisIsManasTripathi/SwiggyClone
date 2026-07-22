import { useState, useContext, useEffect, use, useCallback } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image, Switch, ScrollView } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

import { RestaurantContext } from '../context/RestaurantContext';
import { charLength } from '@react-native-firebase/app/dist/module/internal/web/firebaseFirestorePipelines';

export default function MenuItemEditScreen({ navigation, route }) {

    const { appRestaurant } = useContext(RestaurantContext);

    const [menuItem, setMenuItem] = useState({
        image: route.params.item?.imageUrl ?? "",
        name: route.params.item?.name ?? "",
        description: route.params.item?.description ?? "",
        price: route.params.item?.price?.toString() ?? "",
        // category: route.params.item?.category ?? "",
        isVeg: route.params.item?.veg ?? true,
        available: route.params.item?.inStock ?? false,
        itemId: route.params.item?.inStock ?? null
    });
    console.log(menuItem)
    function updateValue(fieldName, fieldValue) {
        setMenuItem(prevItem => {
            return {
                ...prevItem,
                [fieldName]: fieldValue
            }
        });
    }

    async function handleSave() {
        if (menuItem.itemId) {
            await firestore().collection("menuItems")
                .doc(menuItem.itemId)
                .set({
                    ...route.params.item,
                    name: menuItem.name,
                    inStock: menuItem.available,
                    price: menuItem.price,
                    veg: menuItem.veg
                });
        }
        else {
            console.log("item add initiated...")
            const randDocId = firestore().collection('menuItems').doc().id;
            console.log(randDocId)
            // return
            console.log("item add processing...")
            await firestore()
                .collection("menuItems")
                .doc(randDocId)
                .set({
                    name: menuItem.name,
                    inStock: menuItem.available,
                    price: menuItem.price,
                    veg: menuItem.isVeg,
                    restaurantId: appRestaurant.restaurantId,
                    imageUrl: "https://picsum.photos/200/200?random=12"
                });
            console.log("item added")

        }
    }

    function handleFoodTypeSelect(value) {
        setMenuItem(prevItem => {
            return {
                ...prevItem,
                isVeg: value
            }
        });
    }

    function handleAvailabilityToggle(value) {
        setMenuItem(prevItem => {
            return {
                ...prevItem,
                available: value
            }
        });
        // console.log(value, menuItem.available)
    }

    const screenTitle = route.params.item
        ? "Edit Menu Item"
        : "Add Menu Item";

    const buttonTitle = route.params.item
        ? "Save Changes"
        : "Add Item";

    return (
        <ScrollView
            style={styles.container}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}

            <View style={styles.header}>
                <Pressable onPress={() => navigation.goBack()}>
                    <MaterialCommunityIcons
                        name="arrow-left"
                        size={28}
                        color="#222"
                    />
                </Pressable>

                <Text style={styles.headerTitle}>
                    {screenTitle}
                </Text>

                <View style={{ width: 28 }} />
            </View>

            {/* ================= IMAGE ================= */}

            <View style={styles.sectionCard}>

                <Pressable
                    style={styles.imageContainer}
                // onPress={handleImagePress}
                >
                    {
                        menuItem.image
                            ?

                            <Image
                                source={{ uri: menuItem.image }}
                                style={styles.image}
                            />

                            :

                            <View style={styles.placeholderImage}>

                                <MaterialCommunityIcons
                                    name="image-plus"
                                    size={52}
                                    color="#999"
                                />

                                <Text style={styles.placeholderText}>
                                    Upload Food Image
                                </Text>

                            </View>
                    }

                    <View style={styles.cameraButton}>
                        <MaterialCommunityIcons
                            name="camera"
                            size={20}
                            color="white"
                        />
                    </View>

                </Pressable>

            </View>

            {/* ================= BASIC DETAILS ================= */}

            <View style={styles.sectionCard}>

                <Text style={styles.sectionTitle}>
                    Basic Details
                </Text>

                <Text style={styles.inputLabel}>
                    Item Name
                </Text>

                <TextInput
                    value={menuItem.name}
                    onChangeText={(currVal) => { updateValue("name", currVal) }}
                    placeholder="Chicken Burger"
                    style={styles.input}
                />

                <Text style={styles.inputLabel}>
                    Description
                </Text>

                <TextInput
                    value={menuItem.description}
                    onChangeText={(currVal) => { updateValue("description", currVal) }}
                    placeholder="Describe your item..."
                    multiline
                    style={[
                        styles.input,
                        styles.descriptionInput,
                    ]}
                />

                <Text style={styles.inputLabel}>
                    Price($)
                </Text>

                <TextInput
                    value={menuItem.price}
                    onChangeText={(currVal) => { updateValue("price", currVal) }}
                    placeholder="₹ 249"
                    keyboardType="numeric"
                    style={styles.input}
                />

            </View>

            {/* ================= CATEGORY ================= */}

            {/* <View style={styles.sectionCard}>

                <Text style={styles.sectionTitle}>
                    Category
                </Text>

                {/* <Pressable
                    style={styles.selector}
                    // onPress={handleCategoryPress}
                >

                    <Text
                        style={
                            category
                                ? styles.selectorText
                                : styles.placeholderSelector
                        }
                    >
                        {category || "Select Category"}
                    </Text>

                    <MaterialCommunityIcons
                        name="chevron-down"
                        size={24}
                        color="#777"
                    />

                </Pressable> */}

            {/*}    </View> */}

            {/* ================= FOOD TYPE ================= */}

            <View style={styles.sectionCard}>

                <Text style={styles.sectionTitle}>
                    Food Type
                </Text>

                <View style={styles.foodTypeContainer}>

                    <Pressable
                        style={[
                            styles.foodButton,
                            menuItem.isVeg && styles.selectedFoodButton,
                        ]}
                        onPress={() =>
                            handleFoodTypeSelect(true)
                        }
                    >
                        <MaterialCommunityIcons
                            name="leaf"
                            size={18}
                            color={
                                menuItem.isVeg
                                    ? "#FC8019"
                                    : "#666"
                            }
                        />

                        <Text
                            style={[
                                styles.foodButtonText,
                                menuItem.isVeg &&
                                styles.selectedFoodButtonText,
                            ]}
                        >
                            Veg
                        </Text>

                    </Pressable>

                    <Pressable
                        style={[
                            styles.foodButton,
                            !menuItem.isVeg &&
                            styles.selectedFoodButton,
                        ]}
                        onPress={() =>
                            handleFoodTypeSelect(false)
                        }
                    >
                        <MaterialCommunityIcons
                            name="food-steak"
                            size={18}
                            color={
                                !menuItem.isVeg
                                    ? "#FC8019"
                                    : "#666"
                            }
                        />

                        <Text
                            style={[
                                styles.foodButtonText,
                                !menuItem.isVeg &&
                                styles.selectedFoodButtonText,
                            ]}
                        >
                            Non Veg
                        </Text>

                    </Pressable>

                </View>

            </View>

            {/* ================= AVAILABILITY ================= */}

            <View style={styles.sectionCard}>

                <View style={styles.switchRow}>

                    <View>

                        <Text style={styles.sectionTitle}>
                            Availability
                        </Text>

                        <Text style={styles.switchSubtitle}>
                            Customers can order this item
                        </Text>

                    </View>

                    <Switch
                        value={menuItem.available}
                        onValueChange={(val) => { handleAvailabilityToggle(val) }}
                        thumbColor="#fff"
                        trackColor={{
                            false: "#bbb",
                            true: "#FC8019",
                        }}
                    />

                </View>

            </View>

            {/* ================= SAVE ================= */}

            <Pressable
                style={styles.saveButton}
                onPress={handleSave}
            >

                <MaterialCommunityIcons
                    name="content-save"
                    size={22}
                    color="white"
                />

                <Text style={styles.saveButtonText}>
                    {buttonTitle}
                </Text>

            </Pressable>

        </ScrollView>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F6F6F8",
    },

    header: {
        marginTop: 50,
        marginBottom: 20,
        paddingHorizontal: 20,

        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    headerTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "#222",
    },

    sectionCard: {
        backgroundColor: "#FFF",

        marginHorizontal: 16,
        marginBottom: 18,

        padding: 18,

        borderRadius: 18,

        elevation: 3,

        shadowColor: "#000",
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 3,
        },
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",

        marginBottom: 18,
    },

    /* ---------------- IMAGE ---------------- */

    imageContainer: {
        position: "relative",
        alignSelf: "center",
    },

    image: {
        width: 300,
        height: 180,

        borderRadius: 16,
    },

    placeholderImage: {
        width: 300,
        height: 180,

        borderRadius: 16,

        borderWidth: 2,
        borderStyle: "dashed",
        borderColor: "#CCCCCC",

        justifyContent: "center",
        alignItems: "center",

        backgroundColor: "#FAFAFA",
    },

    placeholderText: {
        marginTop: 10,

        color: "#777",

        fontSize: 15,
        fontWeight: "500",
    },

    cameraButton: {
        position: "absolute",

        bottom: -8,
        right: -8,

        width: 42,
        height: 42,

        borderRadius: 21,

        backgroundColor: "#FC8019",

        justifyContent: "center",
        alignItems: "center",

        elevation: 4,

        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: {
            width: 0,
            height: 2,
        },
    },

    /* ---------------- INPUTS ---------------- */

    inputLabel: {
        fontSize: 15,
        fontWeight: "600",

        color: "#444",

        marginBottom: 8,
        marginTop: 12,
    },

    input: {
        backgroundColor: "#FAFAFA",

        borderWidth: 1,
        borderColor: "#E5E5E5",

        borderRadius: 12,

        paddingHorizontal: 15,
        paddingVertical: 12,

        fontSize: 16,

        color: "#222",
    },

    descriptionInput: {
        minHeight: 110,

        textAlignVertical: "top",
    },

    /* ---------------- CATEGORY ---------------- */

    selector: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        borderWidth: 1,
        borderColor: "#E5E5E5",

        borderRadius: 12,

        backgroundColor: "#FAFAFA",

        paddingHorizontal: 15,
        paddingVertical: 15,
    },

    selectorText: {
        fontSize: 16,
        color: "#222",
    },

    placeholderSelector: {
        fontSize: 16,
        color: "#999",
    },

    /* ---------------- FOOD TYPE ---------------- */

    foodTypeContainer: {
        flexDirection: "row",

        justifyContent: "space-between",

        gap: 12,
    },

    foodButton: {
        flex: 1,

        flexDirection: "row",

        justifyContent: "center",
        alignItems: "center",

        paddingVertical: 14,

        borderRadius: 14,

        backgroundColor: "#F5F5F5",

        borderWidth: 1,
        borderColor: "#DDDDDD",
    },

    selectedFoodButton: {
        backgroundColor: "#FFF4EB",

        borderColor: "#FC8019",
    },

    foodButtonText: {
        marginLeft: 8,

        fontSize: 15,
        fontWeight: "600",

        color: "#666",
    },

    selectedFoodButtonText: {
        color: "#FC8019",
    },

    /* ---------------- SWITCH ---------------- */

    switchRow: {
        flexDirection: "row",

        justifyContent: "space-between",
        alignItems: "center",
    },

    switchSubtitle: {
        marginTop: 4,

        fontSize: 13,

        color: "#888",
    },

    /* ---------------- SAVE ---------------- */

    saveButton: {
        marginHorizontal: 16,
        marginVertical: 20,

        height: 58,

        borderRadius: 16,

        backgroundColor: "#FC8019",

        justifyContent: "center",
        alignItems: "center",

        flexDirection: "row",

        elevation: 5,

        shadowColor: "#000",
        shadowOpacity: 0.15,
        shadowRadius: 8,
        shadowOffset: {
            width: 0,
            height: 3,
        },
    },

    saveButtonText: {
        marginLeft: 10,

        color: "white",

        fontSize: 17,
        fontWeight: "700",
    },
});