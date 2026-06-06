import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { use } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';


export default function HomeScreen() {

  const handleLogout = async () => {
    await GoogleSignin.signOut();
    await auth().signOut();
  };

  const [text, setText] = useState('');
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
  const foodItems = [
    {
      id: 1,
      name: "Pizza",
      description: "Cheesy, crispy & loaded with toppings",
      rating: 4.6,
      deliveryTime: "20-30 min",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591",
    },

    {
      id: 2,
      name: "Burger",
      description: "Juicy, delicious & satisfying",
      rating: 4.5,
      deliveryTime: "15-25 min",
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    },

    {
      id: 3,
      name: "Momos",
      description: "Soft, flavorful & absolutely delightful",
      rating: 4.7,
      deliveryTime: "15-20 min",
      image:
        "https://images.pexels.com/photos/28445591/pexels-photo-28445591.jpeg",
    },

    {
      id: 4,
      name: "Ice Cream",
      description: "Cold, creamy & melt-in-your-mouth",
      rating: 4.4,
      deliveryTime: "10-15 min",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb",
    },
  ];
  return (
    <View style={styles.super}>
      <View style={styles.topBar}>
        <View style={styles.greetingBox}>
          <Text style={styles.greetingText}>Hello, {auth().currentUser.displayName}!👋🏻</Text>
          <Text style={styles.lameLine}>What are you craving today?</Text>
        </View>
        <View style={styles.profileBox}>
          <Image style={styles.profilePic} source={{uri:auth().currentUser.photoURL}} />
        </View>
      </View>
      <View>
        <TextInput style={styles.searchBar} />
      </View>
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
          data={categories}
          renderItem={({ item }) => (
            <Pressable
              style={{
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
              }} 
              onPress={handleLogout}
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
      <FlatList
        data={foodItems}
        style={{ marginTop: 20, borderRadius: 20 }}
        renderItem={({ item }) => (
          <View style={{
            backgroundColor: "#fff",
            borderRadius: 20,
            // padding: 16,

            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 2,
            },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            marginBlock: 5,
            elevation: 4,
            flexDirection: "row"
          }}>

            <View>
              <Image source={{ uri: item.image }} style={{ width: 150, height: 150, borderRadius: 20, borderTopRightRadius: 0, borderBottomRightRadius: 0 }} />
            </View>
            <View style={{ padding: 12, flexShrink: 1, gap: 3 }}>
              <Text style={{ fontSize: 18, fontWeight: 700 }}>{item.name}</Text>
              <Text style={{}}>{item.description}</Text>
              <View style={{ flexDirection: "row" }}>
                <Text>⭐️ {item.rating}</Text>
                <Text> {item.deliveryTime}</Text>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  super: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    // backgroundColor: '#121314',
    padding: 20
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 40,
    marginBottom: 40,
    marginTop: 10
  },
  greetingBox: {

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
    color: '#000',
    marginBottom: 25
  },
  popularCategoryBox: {

  }

});
