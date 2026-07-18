import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import firestore from '@react-native-firebase/firestore';

import { useContext } from "react";
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';
import AdvanceAddButton from '../components/AdvanceAddButton';


export default function OwnerDashBoardScreen({ route, navigation }) {
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const loadAnalytics = async () => {
            await firestore().collection("restaurants").doc()
        }
    })

    return (
        <View style={styles.super}>
            <View style={styles.highlightsBoard}>
                <View style={styles.mainHighlight}></View>
                <View style={styles.sideHighlight}></View>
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
                    <Pressable onPress={()=>{navigation.navigate("Profile")}} style={[styles.optionButtons,]}>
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

    },
    rows: {
        flexDirection: "row",
    },
    optionButtons: {
        backgroundColor: "#dd4600"
    }
})