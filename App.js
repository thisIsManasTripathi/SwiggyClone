import { useEffect, useState, useContext } from "react";
import auth from "@react-native-firebase/auth";
import { NavigationContainer } from "@react-navigation/native";
import { StyleSheet } from "react-native";
import { LogBox } from "react-native";

import CartProvider from "./context/CartContext";
import UserProvider from "./context/UserContext";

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


  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged((firebaseUser) => {
      // console.log("AUTH CHANGED", firebaseUser);
      setUser(firebaseUser);
      setLoading(false)
    })

    return unsubscribe
  }, []);

  // console.log("USER STATE =", user);
  // console.log("LOADING =", loading);
  console.log("user : ",user)

  if (loading) return null

  return (
    <UserProvider>

      <CartProvider>

        <NavigationContainer>
          {!user 
          ? <AuthStack /> 
          : (user.role === "owner")
            ? <OwnerStack /> 
            : <CustomerStack />
          }
        </NavigationContainer>

      </CartProvider>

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
