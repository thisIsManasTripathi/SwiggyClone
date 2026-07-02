import { useState, useContext } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import firestore from '@react-native-firebase/firestore';

import { UserContext } from '../context/UserContext';



export default function ProfileEditScreen({ navigation }){
      const { appUser, setAppUser } = useContext(UserContext);
      
}