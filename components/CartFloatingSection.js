import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { useContext } from 'react';
import { CartContext } from '../context/CartContext';


export default function CartFloatingSection(props) {
    const {cartItems} = useContext(CartContext);
    console.log(props.restaurant)
    let totalItems = 0;
    cartItems.forEach(element => {
        totalItems += element.quantity;
    });

    return (
        <View style={styles.card}>
            <View style={{flexDirection: "row", alignItems:"center"}}>
                <Image style={styles.restaurantImage} source={{ uri: props.restaurant.imageUrl }} />
                <View style={{ alignItems: "left", padding: 10, justifyContent: "flex-start", paddingLeft: 20 }}>
                    <Text style={{ fontWeight: 600, fontSize: 16 }}>{props.restaurant.name}</Text>
                    <Text>View Full Menu</Text>
                </View>
            </View>
            <View>
                <Pressable style={styles.checkoutBtn} onPress={()=>{props.navigationObj.navigate("Checkout")}}>
                    <Text style={{color:"#fff", fontSize:13 }}>
                        {totalItems} {totalItems>1?"items":"item"}
                    </Text>
                    <Text style={{ fontWeight: 600, fontSize: 14, color:"#fff" }}>
                        Checkout
                    </Text>
                </Pressable>

                {/* <Pressable style={styles.deleteCartBtn}>

                </Pressable> */}
                
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    card: {
        // width:"110%",
        flexDirection: "row",
        padding: 10,
        paddingVertical: 15,
        // backgroundColor: "red", 
        backgroundColor: "#f9f9f9", 
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: 15, 
    },
    checkoutBtn: {
        backgroundColor: "#1ba672",
        padding:7,
        alignItems:"center",
        borderRadius:10
    },
    deleteCartBtn: {
        
    },
    restaurantImage:{
        alignItems: "center",
        width:60,
        height:60,
        borderRadius:25
    },


})