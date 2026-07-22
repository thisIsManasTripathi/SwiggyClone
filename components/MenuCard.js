import React from "react";
import {
    View,
    Text,
    Image,
    Pressable,
    StyleSheet,
} from "react-native";

import MaterialCommunityIcons
from "@expo/vector-icons/MaterialCommunityIcons";

import { useNavigation } from "@react-navigation/native";

export default function MenuCard({item}) {
    const navigation = useNavigation();

    return (

        <View style={styles.card}>

            {/* Image */}

            <Image
                source={{ uri: item.imageUrl }}
                style={styles.image}
            />

            {/* Right Side */}

            <View style={styles.rightContainer}>

                {/* Top */}

                <View style={styles.topRow}>

                    <View style={{ flex: 1 }}>

                        <Text
                            numberOfLines={1}
                            style={styles.name}
                        >
                            {item.name}
                        </Text>

                        <View style={styles.badgeRow}>

                            {/* Rating */}

                            <View style={styles.ratingBadge}>

                                <MaterialCommunityIcons
                                    name="star"
                                    size={13}
                                    color="white"
                                />

                                <Text style={styles.ratingText}>
                                    {item.rating}
                                </Text>

                            </View>

                            {/* Veg */}

                            <View
                                style={[
                                    styles.vegBadge,
                                    {
                                        backgroundColor:
                                            item.veg
                                                ? "#E8F5E9"
                                                : "#FCE4EC",
                                    },
                                ]}
                            >

                                <MaterialCommunityIcons
                                    name={
                                        item.veg
                                            ? "leaf"
                                            : "food-drumstick"
                                    }
                                    size={15}
                                    color={
                                        item.veg
                                            ? "#2E7D32"
                                            : "#C62828"
                                    }
                                />

                                <Text
                                    style={[
                                        styles.vegText,
                                        {
                                            color:
                                                item.veg
                                                    ? "#2E7D32"
                                                    : "#C62828",
                                        },
                                    ]}
                                >
                                    {item.veg
                                        ? "Veg"
                                        : "Non Veg"}
                                </Text>

                            </View>

                        </View>

                        {/* Availability */}

                        <View
                            style={[
                                styles.stockBadge,
                                {
                                    backgroundColor:
                                        item.inStock
                                            ? "#22A559"
                                            : "#D32F2F",
                                },
                            ]}
                        >

                            <Text style={styles.stockText}>

                                {item.inStock
                                    ? "Available"
                                    : "Out of Stock"}

                            </Text>

                        </View>

                    </View>

                    {/* Price */}

                    <Text style={styles.price}>

                        ₹{item.price}

                    </Text>

                </View>

                {/* Divider */}

                <View style={styles.divider} />

                {/* Buttons */}

                <View style={styles.bottomRow}>

                    <Pressable
                        onPress={()=>{navigation.navigate("MenuItemEdit", {item: item})}}
                        style={styles.editButton}
                    >

                        <MaterialCommunityIcons
                            name="pencil-outline"
                            size={18}
                            color="#FC8019"
                        />

                        <Text style={styles.editText}>
                            Edit
                        </Text>

                    </Pressable>

                    <Pressable
                        // onPress={onDelete}
                        style={styles.deleteButton}
                    >

                        <MaterialCommunityIcons
                            name="delete-outline"
                            size={18}
                            color="#E53935"
                        />

                        <Text style={styles.deleteText}>
                            Delete
                        </Text>

                    </Pressable>

                </View>

            </View>

        </View>

    );
}
const styles = StyleSheet.create({

card:{
    backgroundColor:"#FFF",
    borderRadius:18,
    flexDirection:"row",
    padding:12,
    marginBottom:16,

    elevation:3,

    shadowColor:"#000",
    shadowOpacity:0.08,
    shadowRadius:6,
    shadowOffset:{
        width:0,
        height:2,
    },
},

image:{
    width:90,
    height:90,
    borderRadius:14,
},

rightContainer:{
    flex:1,
    marginLeft:14,
},

topRow:{
    flexDirection:"row",
},

name:{
    fontSize:18,
    fontWeight:"700",
    color:"#222",
},

price:{
    fontSize:21,
    fontWeight:"800",
    color:"#FC8019",
    marginLeft:10,
},

badgeRow:{
    flexDirection:"row",
    alignItems:"center",
    marginTop:8,
},

ratingBadge:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#22A559",
    paddingHorizontal:8,
    paddingVertical:4,
    borderRadius:12,
},

ratingText:{
    color:"white",
    marginLeft:4,
    fontWeight:"700",
    fontSize:12,
},

vegBadge:{
    flexDirection:"row",
    alignItems:"center",
    marginLeft:8,
    paddingHorizontal:8,
    paddingVertical:4,
    borderRadius:12,
},

vegText:{
    marginLeft:4,
    fontWeight:"700",
    fontSize:12,
},

stockBadge:{
    marginTop:10,
    alignSelf:"flex-start",
    paddingHorizontal:10,
    paddingVertical:5,
    borderRadius:10,
},

stockText:{
    color:"white",
    fontWeight:"700",
    fontSize:12,
},

divider:{
    height:1,
    backgroundColor:"#ECECEC",
    marginVertical:10,
},

bottomRow:{
    flexDirection:"row",
    justifyContent:"space-between",
},

editButton:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#FFF7EE",
    paddingHorizontal:14,
    paddingVertical:8,
    borderRadius:12,
},

deleteButton:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#FFF2F2",
    paddingHorizontal:14,
    paddingVertical:8,
    borderRadius:12,
},

editText:{
    marginLeft:5,
    color:"#FC8019",
    fontWeight:"700",
},

deleteText:{
    marginLeft:5,
    color:"#E53935",
    fontWeight:"700",
},

});