import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useEffect } from "react";
import auth from "@react-native-firebase/auth";

export default function App() {
  useEffect(() => {
    console.log("Firebase initialized");
    console.log(auth());
  }, []);

  return (
    <View style={styles.container}>
      <Text style={{color:"#fff"}}>Wassup Dawgg!</Text>
      <StatusBar style="auto" />
    </View>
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
