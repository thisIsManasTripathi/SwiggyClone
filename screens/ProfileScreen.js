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
                    <Pressable onPress={() => { navigation.navigate("EditProfile") }}><MaterialCommunityIcons name="account-edit-outline" size={30} color="#fff" /></Pressable>

                </View>
                <Image style={styles.profilePic} source={{ uri: auth().currentUser.photoURL }} />

                <View style={styles.detailBox}>
                    <Text style={{ color: "#ffffffa4", fontSize: 18 }}>{appUser.name}</Text>
                    <Text style={{ color: "#ffffff8b", fontSize: 16 }}>{appUser.email}</Text>
                </View>
            </View>
            <View style={styles.body}>
                <Pressable style={styles.logOutBtn} onPress={handleLogout}>
                    <Text style={styles.buttonText}>Log Out</Text>
                </Pressable>
                {appUser.role=="customer"
                ?<Pressable style={styles.logOutBtn} onPress={()=>{navigation.navigate("OwnerRegistration")}}>
                    <Text style={styles.buttonText}>Register as an Owner</Text>
                </Pressable>
                :null}
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    super: {
        flex: 1,
    },
    profileBox: {
        backgroundColor: "#000",
        // alignItems: "center",
        marginBottom: 25,
        borderRadius: 30,
        paddingVertical: 40,
        justifyContent: "center"
    },
    menuButtons: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingHorizontal:20,
        paddingVertical:5,
    },
    profilePic: {
        width: 85,
        height: 85,
        borderRadius: 50,
        borderTopLeftRadius: 0,
        borderTopRightRadius: 0,
        borderWidth: 2,
        borderColor: "#fff",
        margin:"auto",
        marginTop: 35,
        marginBottom: 10
    },
    detailBox: {
        alignItems: "center"
    },
    logOutBtn: {
        // backgroundColor: "#eb8e8ec5",
        backgroundColor: "#3c353565",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 10,
        width: "50%",
        alignItems: "center"
    },
    buttonText: {
        color: "#000",
        fontSize: 16,
        fontWeight: "600",
    },
    body: {
        alignItems: "center"
    }
})