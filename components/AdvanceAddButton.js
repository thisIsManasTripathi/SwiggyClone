import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { useContext } from 'react';
import { CartContext } from '../context/CartContext';


export default function AdvanceAddButton(props) {
    return (
        <View style={styles.addButtonContainer}>
            <Pressable style={[styles.addButton, styles.addButtonLeft]} onPress={() => { props.updateQuantity(props.itemId, -1) }}>
                <Text style={{ color: "#fff", fontWeight: 500, fontSize: 13 }}>
                    -
                </Text>
            </Pressable>
            <Pressable style={[styles.addButton, styles.addButtonMain]} >
                <Text style={{ color: "#fff", fontWeight: 500, fontSize: 13 }}>
                    {props.quantity}
                </Text>
            </Pressable>
            <Pressable style={[styles.addButton, styles.addButtonRight]} onPress={() => { props.updateQuantity(props.itemId, 1) }}>
                <Text style={{ color: "#fff", fontWeight: 500, fontSize: 13 }}>
                    +
                </Text>
            </Pressable>
        </View>
    )
}
const styles = StyleSheet.create({
    addButtonContainer: {
        flexDirection: "row",

    },
    addButton: {
        backgroundColor: "#1ba672",
        padding: 11,
        paddingVertical: 3,
        borderRadius: 8,
    },
    addButtonLeft: {
        borderRadius: 0,
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
    },
    addButtonRight: {
        borderRadius: 0,
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
    },
    addButtonMain: {
        borderRadius: 0,
    },
})
