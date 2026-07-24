import React, { useState, useContext } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import { UserContext } from '../context/UserContext';


export default function ProfileScreen({ navigation }) {
    const { appUser, setAppUser } = useContext(UserContext);

    const handleLogout = async () => {
        await GoogleSignin.signOut();
        await auth().signOut();
    };
    if (appUser)
        return (
            <View style={styles.super}>
                <View style={styles.profileBox}>
                    <View style={styles.menuButtons}>
                        <Pressable onPress={() => { navigation.goBack() }}><MaterialCommunityIcons name="arrow-left" size={30} color="#fff" /></Pressable>

                    </View>
                    <Image style={styles.profilePic} source={{ uri: auth().currentUser.photoURL }} />

                    <View style={styles.detailBox}>
                        <Text style={{ color: "#ffffffa4", fontSize: 18 }}>{appUser.name}</Text>
                        <Text style={{ color: "#ffffff8b", fontSize: 16 }}>{appUser.email}</Text>
                        <Text style={styles.roleChip}>
                            {appUser.role === "owner"
                                ? "Owner"
                                : "Customer"}
                        </Text>
                    </View>
                </View>
                <View style={styles.body}>

                    <Text style={styles.sectionHeading}>
                        Account
                    </Text>

                    <View style={styles.optionCard}>

                        <Pressable
                            style={styles.optionRow}
                            onPress={() => navigation.navigate("EditProfile")}
                        >
                            <View style={styles.optionLeft}>
                                <MaterialCommunityIcons
                                    name="account-outline"
                                    size={24}
                                    color="#303030"
                                />

                                <Text style={styles.optionText}>
                                    Edit Profile
                                </Text>
                            </View>

                            <MaterialCommunityIcons
                                name="chevron-right"
                                size={24}
                                color="#A0A0A0"
                            />
                        </Pressable>

                        <View style={styles.divider} />

                        <Pressable
                            style={styles.optionRow}
                            onPress={() => navigation.navigate("OrderHistory")}
                        >
                            <View style={styles.optionLeft}>
                                <MaterialCommunityIcons
                                    name="clipboard-text-outline"
                                    size={24}
                                    color="#303030"
                                />

                                <Text style={styles.optionText}>
                                    My Orders
                                </Text>
                            </View>

                            <MaterialCommunityIcons
                                name="chevron-right"
                                size={24}
                                color="#A0A0A0"
                            />
                        </Pressable>

                        {
                            appUser.role === "customer" && (
                                <>
                                    <View style={styles.divider} />

                                    <Pressable
                                        style={styles.optionRow}
                                        onPress={() =>
                                            navigation.navigate(
                                                "OwnerRegistration"
                                            )
                                        }
                                    >
                                        <View style={styles.optionLeft}>
                                            <MaterialCommunityIcons
                                                name="storefront-outline"
                                                size={24}
                                                color="#303030"
                                            />

                                            <Text style={styles.optionText}>
                                                Register as Owner
                                            </Text>
                                        </View>

                                        <MaterialCommunityIcons
                                            name="chevron-right"
                                            size={24}
                                            color="#A0A0A0"
                                        />
                                    </Pressable>
                                </>
                            )
                        }

                    </View>

                    <Text style={styles.sectionHeading}>
                        Danger Zone
                    </Text>

                    <Pressable
                        style={styles.logoutCard}
                        onPress={handleLogout}
                    >

                        <View style={styles.optionLeft}>

                            <MaterialCommunityIcons
                                name="logout"
                                size={24}
                                color="#D9534F"
                            />

                            <Text style={styles.logoutText}>
                                Log Out
                            </Text>

                        </View>

                        <MaterialCommunityIcons
                            name="chevron-right"
                            size={24}
                            color="#A0A0A0"
                        />

                    </Pressable>

                </View>
            </View>
        )
}
const styles = StyleSheet.create({
    super: {
        flex: 1,
        backgroundColor: "#F5F6FA",
    },

    /* ---------- Header ---------- */

    profileBox: {
        backgroundColor: "#000",
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        paddingTop: 45,
        paddingBottom: 30,
    },

    menuButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal: 20,
    },

    profilePic: {
        width: 90,
        height: 90,
        borderRadius: 45,
        borderWidth: 2,
        borderColor: "#FFF",
        alignSelf: "center",
        marginTop: 35,
        marginBottom: 12,
    },

    detailBox: {
        alignItems: "center",
    },

    roleChip: {
        marginTop: 10,
        backgroundColor: "#2C2C2C",
        color: "#FFFFFF",
        paddingHorizontal: 14,
        paddingVertical: 5,
        borderRadius: 20,
        fontSize: 13,
        fontWeight: "600",
        overflow: "hidden",
    },

    /* ---------- Body ---------- */

    body: {
        flex: 1,
        paddingHorizontal: 18,
        paddingTop: 10,
    },

    sectionHeading: {
        fontSize: 15,
        fontWeight: "700",
        color: "#666",
        marginBottom: 10,
        marginTop: 18,
        marginLeft: 4,
    },

    /* ---------- Cards ---------- */

    optionCard: {
        backgroundColor: "#FFF",
        borderRadius: 18,
        overflow: "hidden",

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: 4,
        },

        elevation: 3,
    },

    logoutCard: {
        backgroundColor: "#FFF",
        borderRadius: 18,

        paddingHorizontal: 18,
        paddingVertical: 18,

        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10,
        shadowOffset: {
            width: 0,
            height: 4,
        },

        elevation: 3,
    },

    /* ---------- Rows ---------- */

    optionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

        paddingHorizontal: 18,
        paddingVertical: 18,
    },

    optionLeft: {
        flexDirection: "row",
        alignItems: "center",
    },

    optionText: {
        marginLeft: 16,
        fontSize: 17,
        fontWeight: "500",
        color: "#333",
    },

    logoutText: {
        marginLeft: 16,
        fontSize: 17,
        fontWeight: "600",
        color: "#D9534F",
    },

    divider: {
        height: 1,
        backgroundColor: "#EFEFEF",
        marginLeft: 58,
    },
});