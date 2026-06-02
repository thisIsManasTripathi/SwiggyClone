import React, { useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

GoogleSignin.configure({
  webClientId:
    '563374085951-jh28lricrdu6rdkcj346s0jr2o0hdhjo.apps.googleusercontent.com',
});




export default function LoginScreen({ onLogin }) {

const handleGoogleLogin = async () => {
  try {
    await GoogleSignin.hasPlayServices();

    await GoogleSignin.signOut();

    const signInResult = await GoogleSignin.signIn();

    console.log("Google Result:", signInResult);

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

    console.log(
      "Firebase User:",
      userCredential.user
    );

  } catch (error) {
    console.log(error);
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Swiggy Clone</Text>

      <TouchableOpacity onPress={handleGoogleLogin}>
        <Text>Sign In With Google</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 30,
  },

  button: {
    backgroundColor: "#4285F4",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});