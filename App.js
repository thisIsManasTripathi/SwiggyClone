import { useEffect, useState, useContext } from "react";
import auth from "@react-native-firebase/auth";
import { NavigationContainer } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import { LogBox } from "react-native";

import firestore from '@react-native-firebase/firestore';

import CartProvider from "./context/CartContext";
import UserProvider from "./context/UserContext";
import RestaurantProvider from "./context/RestaurantContext";

import AuthStack from "./navigation/AuthStack";
import AppStack from "./navigation/AppStack";
import OwnerStack from "./navigation/OwnerStack";
import CustomerStack from "./navigation/CustomerStack";



// LogBox.ignoreLogs([
//   "This method is deprecated (as well as all React Native Firebase namespaced API)",
// ]);
// console.log(auth().currentUser.email)


export default function App() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState(null);


  useEffect(() => {
    // console.log("app js ue1 ran")
    const unsubscribe = auth().onAuthStateChanged((firebaseUser) => {
      // console.log("AUTH CHANGED", firebaseUser);
      setUser(firebaseUser);
    })

    return unsubscribe
  }, []);

  useEffect(() => {

    const fetchRole = async () => {
      // console.log("app js ue2 ran")
      const appUserObj = await firestore().collection("users").doc(user.uid).get();
      setRole(appUserObj.data().role);
      setLoading(false)
      console.log("role : ", role)
    }
    fetchRole()
  }, [user])

  // console.log("USER STATE =", user);
  // console.log("LOADING =", loading);
  // console.log("role : ", role)

  if (loading) return null

  return (
    <UserProvider>
      <RestaurantProvider>
        
        <CartProvider>

          <NavigationContainer>
            {!user
              ? <AuthStack />
              : (role === "owner")
                ? <OwnerStack />
                : <CustomerStack />
            }
          </NavigationContainer>

        </CartProvider>

      </RestaurantProvider>

    </UserProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#262626',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
