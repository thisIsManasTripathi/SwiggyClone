import React, { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image
} from "react-native";
import { LogBox } from "react-native";
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth, { connectAuthEmulator } from '@react-native-firebase/auth';

import firestore from '@react-native-firebase/firestore';


LogBox.ignoreLogs([
  "This method is deprecated",
]);
// console.log(auth().currentUser.email)

GoogleSignin.configure({
  webClientId:
    '563374085951-jh28lricrdu6rdkcj346s0jr2o0hdhjo.apps.googleusercontent.com',
});




export default function LoginScreen() {

  const handleUserAfterLogIn = async (userObj) => {
    console.log(userObj.uid)
    const user = await firestore().collection('users').doc(userObj.uid).get();
    // console.log(user.exists())
    if (user.exists() === false) {
        console.log("user does not exist")
        await firestore()
          .collection("users")
          .doc(userObj.uid)
          .set({
            name: userObj.displayName ,
            email: userObj.email,
            phoneNumber: userObj.phoneNumber, 
            address: "",
            role: "customer"
          });
          console.log("user added")
    } else {

        console.log("user exists", user.data())

    }
  }

  const handleGoogleLogin = async () => {

    

    try {
      await GoogleSignin.hasPlayServices();

      await GoogleSignin.signOut();

      const signInResult = await GoogleSignin.signIn();

      // console.log("Google Result:", signInResult);

      const idToken = signInResult.data?.idToken;

      if (!idToken) {
        throw new Error("No ID Token received");
      }

      const googleCredential =
        auth.GoogleAuthProvider.credential(idToken);

      const userCredential =
        await auth().signInWithCredential(
          googleCredential
        );

      // console.log(
      //   "Firebase User:",
      //   userCredential.user
      // );

      await handleUserAfterLogIn(userCredential.user)


    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {`One app for food,\ngrocery, dining\nand more in mins!`}
      </Text>

      <Image 
        style={{
          width: 300,
          height: 250
        }} 
        source={require("../assets/login_screen_poster.png")}
      />
      <View style={styles.loginContainer}>
        <TouchableOpacity style={styles.button} onPress={handleGoogleLogin}>
          <Text style={styles.buttonText}>Sign In With Google</Text>
        </TouchableOpacity>
{/* 
        <Text>
          By tapping, I accept the Privacy Policy and Terms of Use
        </Text> */}

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    // padding: 20,
    backgroundColor: "#fc4b00"

  },

  title: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 70,

  },

  // posterImg: {
  //   width: 80
  // },

  loginContainer: {
    backgroundColor: "#fff",
    width: "100%",
    height: "20%",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 50
  },

  button: {
    backgroundColor: "#fc4b00",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    width: "50%"
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center"
  },
});