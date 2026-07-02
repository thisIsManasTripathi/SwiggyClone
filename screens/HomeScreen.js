import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { use } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { CartContext } from '../context/CartContext';
import { UserContext } from '../context/UserContext';
import { useContext } from 'react';

import CartFloatingSection from '../components/CartFloatingSection';
import { set } from '@react-native-firebase/app/dist/module/internal/web/firebaseDatabase';

export default function HomeScreen({ navigation }) {
  // console.log(auth().app.options.projectId);

  const [text, setText] = useState('');
  const [restaurants, setRestaurants] = useState('');
  const { cartItems, cartRestaurant } = useContext(CartContext);
  const { appUser, setAppUser } = useContext(UserContext);

  // console.log("cart items : ",cartItems)

  useEffect(() => {

    const fetchRestaurants = async () => {

      const data = await firestore().collection("restaurants").get()
      // console.log("use effect ran")
      const resData = data.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      // console.log(resData)
      setRestaurants(resData)
    }
    fetchRestaurants()
  }, [])


  console.log(appUser)

  const categories = [
    {
      name: "Pizza",
      icon: "🍕",
    },
    {
      name: "Burger",
      icon: "🍔",
    },
    {
      name: "Momos",
      icon: "🥟",
    },
    {
      name: "Ice Cream",
      icon: "🍦",
    },
    {
      name: "Drinks",
      icon: "🥤",
    },
  ];

  if (appUser) {
    return (
      <View style={styles.super}>
        <View style={styles.topBar}>
          <View style={styles.greetingBox}>
            <Text style={styles.greetingText}>Hello, {appUser.name}!👋🏻</Text>
            <Text style={styles.lameLine}>What are you craving today?</Text>
          </View>
          <View style={styles.profileBox}>
            <Pressable onPress={() => { navigation.navigate("Profile") }}>
              <Image style={styles.profilePic} source={{ uri: auth().currentUser.photoURL }} />
            </Pressable>
          </View>
        </View>
        <Pressable onPress={() => { navigation.navigate("Search") }}>
          <Text style={styles.searchBar}>Search for your favorite Dishes and Restaurants</Text>
        </Pressable>
        <View style={styles.popularCategoryBox}>
          <View style={{ flexDirection: "row", justifyContent: 'space-between', marginBottom: 10 }}>
            <Text style={{ fontWeight: 700 }}>🔥 Popular Categories</Text>
            <Pressable>
              <Text style={{ color: "#d76b24" }}>
                See all &gt;
              </Text>
            </Pressable>
          </View>
          <FlatList horizontal
            style={{ marginBottom: 10 }}
            data={categories}
            renderItem={({ item }) => (
              <Pressable
                style={styles.categoryTiles}
              // onPress={migrateMenuItems}
              >
                <Text>
                  {item.icon}
                </Text>
                <Text >
                  {item.name}
                </Text>
              </Pressable>
            )}
            keyExtractor={(item, index) => index.toString()}
          />
        </View>
        <Text style={{ fontWeight: 600 }}>Top {restaurants.length} restaurants to explore</Text>
        <FlatList
          data={restaurants}
          style={{ marginTop: 10, borderRadius: 20 }}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.restaurantCard,
                pressed && styles.cardPressed,
              ]}
              onPress={() => {
                navigation.navigate("Restaurant", { restaurantId: item.id })
              }}
            >

              <View>
                <Image source={{ uri: item.imageUrl }} style={{ width: "100%", height: 200, borderRadius: 20, borderBottomRightRadius: 0, borderBottomLeftRadius: 0 }} />
              </View>
              <View style={{ padding: 12, flexShrink: 1, gap: 3 }}>
                <Text style={{ fontSize: 16, fontWeight: 900 }}>{item.name}</Text>
                {/* <Text style={{}}>{item.}</Text> */}
                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <View style={styles.starContainer}>
                    <MaterialCommunityIcons name="star" size={15} color="#fff" />
                  </View>
                  <Text style={{ color: "gray", fontSize: 13, fontWeight: "condensedBold" }}> {item.rating} • </Text>
                  <Text style={{ color: "gray", fontSize: 13, fontWeight: "condensedBold" }}>{item.address}</Text>
                </View>
                <Text style={{ color: "gray", fontSize: 13, fontWeight: "condensedBold" }}>{item.description}</Text>
              </View>
            </Pressable>
          )}
        />
        {(cartItems.length > 0) ?
          <CartFloatingSection
            restaurant={cartRestaurant}
            navigationObj={navigation}
          />
          : null}
      </View>
    );
  }
  else {
    return
    (
      <Text>Aa rha hu BC</Text>
    )
  }
}

const styles = StyleSheet.create({
  super: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    // backgroundColor: '#121314',
    padding: 20
  },
  topBar: {
    width: "100%",
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 40,
    marginBottom: 10,
    marginTop: 10,
  },
  greetingBox: {
    marginBottom: 20
  },
  greetingText: {
    color: '#000',
    fontSize: 20,
    fontWeight: 600

  },
  lameLine: {
    color: '#757981',
    fontWeight: 500

  },
  profileBox: {

  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 50
  },

  searchBar: {
    // height: 20,
    borderWidth: 2,
    borderColor: '#e4e4e7',
    backgroundColor: "#fff",
    borderRadius: 10,
    // fontSize: 20,
    color: '#6f6f6f',
    marginBottom: 25,
    padding: 15,
    fontSize: 12
  },
  popularCategoryBox: {

  },
  categoryTiles: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,

    elevation: 4,
    marginRight: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBlock: 5
    // height: 100
  },
  restaurantCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    // padding: 16,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    marginBlock: 10,
    elevation: 4,
    flexDirection: "column",
  },
  cardPressed: {
    opacity: 0.5,
  },
  starContainer: {
    backgroundColor: "#116649",
    width: 16,
    height: 16,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center"
  }

});
