import { useState, useEffect, useContext } from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import firestore from '@react-native-firebase/firestore';

import { UserContext } from '../context/UserContext';
import { RestaurantContext } from '../context/RestaurantContext';

export default function RestaurantDetailsScreen({ navigation }) {
    const { appRestaurant } = useContext(RestaurantContext);

    const InfoCard = ({ icon, title, value }) => (
        <View style={styles.card}>
            <View style={styles.row}>
                <MaterialCommunityIcons name={icon} size={22} color="#FC8019" />
                <Text style={styles.cardTitle}>{title}</Text>
            </View>
            <Text style={styles.cardValue}>{value}</Text>
        </View>
    );

    return (
        <ScrollView style={styles.container}>
            <View>
                <Image source={{ uri: appRestaurant.imageUrl }} style={styles.image} />
                <Pressable style={styles.back} onPress={() => navigation?.goBack()}>
                    <MaterialCommunityIcons name="arrow-left" size={22} />
                </Pressable>
                <Pressable style={styles.edit}>
                    <MaterialCommunityIcons name="camera-outline" size={20} color="#fff" />
                </Pressable>
            </View>

            <View style={styles.content}>
                <Text style={styles.name}>{appRestaurant.name}</Text>

                <View style={styles.rating}>
                    <MaterialCommunityIcons name="star" size={16} color="#fff" />
                    <Text style={styles.ratingText}>{appRestaurant.rating}</Text>
                </View>

                <InfoCard icon="map-marker-outline" title="Address" value={appRestaurant.address} />
                <InfoCard icon="phone-outline" title="Contact Number" value={appRestaurant.phoneNumber} />
                <InfoCard icon="silverware-fork-knife" title="Cuisines" value={appRestaurant.cuisines.join(", ")} />

                <Pressable style={styles.button} onPress={()=>{navigation.navigate("RestaurantEditDetails")}}>
                    <MaterialCommunityIcons name="pencil-outline" size={20} color="#fff" />
                    <Text style={styles.buttonText}>Edit Restaurant Details</Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F6F6F8' },
    image: { width: '100%', height: 260, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
    back: { position: 'absolute', top: 50, left: 18, width: 42, height: 42, borderRadius: 21, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
    edit: { position: 'absolute', bottom: 18, right: 18, width: 46, height: 46, borderRadius: 23, backgroundColor: '#FC8019', justifyContent: 'center', alignItems: 'center' },
    content: { padding: 20 },
    name: { fontSize: 30, fontWeight: '800', marginBottom: 12 },
    rating: { alignSelf: 'flex-start', flexDirection: 'row', backgroundColor: '#22A559', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, marginBottom: 20 },
    ratingText: { color: '#fff', fontWeight: '700', marginLeft: 6 },
    card: { backgroundColor: '#fff', borderRadius: 18, padding: 18, marginBottom: 16, elevation: 2 },
    row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    cardTitle: { marginLeft: 10, fontWeight: '700', fontSize: 17 },
    cardValue: { fontSize: 16, color: '#666', lineHeight: 24 },
    button: { marginTop: 10, backgroundColor: '#FC8019', paddingVertical: 16, borderRadius: 18, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: '700', fontSize: 16, marginLeft: 8 }
});