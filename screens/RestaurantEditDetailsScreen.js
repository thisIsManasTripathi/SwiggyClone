import { useState, useContext } from 'react';
import { StyleSheet, Text, View, TextInput, FlatList, Pressable, Image } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import CustomTextInput from '../components/CustomTextInput';

import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';

import { UserContext } from '../context/UserContext';
import { RestaurantContext } from '../context/RestaurantContext';
import { type } from '@react-native-firebase/app/dist/module/internal/web/firebaseFirestorePipelines';


export default function RestaurantEditDetailsScreen({ navigation }) {
    const { appRestaurant, setAppRestaurant } = useContext(RestaurantContext);
    const [inpStateArray, setInpStateArr] = useState([false, false, false])
    const [inpValueArray, setInpValueArr] = useState([appRestaurant.phoneNumber, appRestaurant.address, appRestaurant.cuisines.join(",")]);

    function changeEditStatus(idx){
        setInpStateArr(prevArr => {
            let newArr = [...prevArr];
            newArr[idx] = !newArr[idx];
            return newArr;
        })
    }

    function changeValue(value, idx){
        setInpValueArr(prevArr => {
            let newArr = [...prevArr];
            newArr[idx] = value;
            return newArr;
        })   
    }

    async function updateDetails(fieldName, fieldValue, idx){
        try {
        if (fieldName=="cuisines") {
            // console.log("hahah")
            fieldValue = fieldValue.trim().split(",");
            // console.log(typeof(fieldValue), fieldValue[0]);
        }
        console.log(`${fieldName} : ${fieldValue} with index : ${idx}`);
        console.log(auth().currentUser.uid);
        // return 
        await firestore().collection("restaurants")
        .doc(appRestaurant.restaurantId)
        .set({
            ...appRestaurant,
            [fieldName]: fieldValue
        });
        changeEditStatus(idx)
        setAppRestaurant(prevRestaurant => {
            return ({
            ...prevRestaurant,
            [fieldName]: fieldValue
        })
        })
    } catch (err) {
        console.log(err)
    }

    } 

    console.log(inpValueArray[2]);
    // let cuisineString = inpValueArray[2].join(",");
    console.log(inpValueArray)
    return (
        <View style={styles.super}>
            <View style={styles.menuButtons}>
                <Pressable onPress={() => { navigation.goBack() }}><MaterialCommunityIcons name="arrow-left" size={32} color="#595959" /></Pressable>
                <Text style={{ fontSize: 20, fontWeight: 600 }}>Edit Restaurant Details</Text>
            </View>

            <View style={styles.main}>

                <CustomTextInput
                    idx={0}
                    fieldLabel={"Phone No."}
                    fieldName={"phoneNumber"}
                    fieldValue={inpValueArray[0]}
                    isEditing={inpStateArray[0]}
                    changeEditStatus={changeEditStatus}
                    changeValue={changeValue}
                    updateDetails={updateDetails}
                />

                <CustomTextInput
                    idx={1}
                    fieldLabel={"Address"}
                    fieldName={"address"}
                    fieldValue={inpValueArray[1]}
                    isEditing={inpStateArray[1]}
                    changeEditStatus={changeEditStatus}
                    changeValue={changeValue}
                    updateDetails={updateDetails}
                />

                <CustomTextInput
                    idx={2}
                    fieldLabel={"Cuisines"}
                    fieldName={"cuisines"}
                    fieldValue={inpValueArray[2]}
                    isEditing={inpStateArray[2]}
                    changeEditStatus={changeEditStatus}
                    changeValue={changeValue}
                    updateDetails={updateDetails}
                />
            </View>

        </View>
    )
}
const styles = StyleSheet.create({
    super: {
        flex: 1,
        paddingHorizontal: 10,
        paddingVertical: 10,
        alignItems: "center",
    },
    main: {
        width:"100%",
        alignItems: "center",
        gap: 30,
        marginTop:30,
    },
    menuButtons: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingHorizontal: 20,
        paddingVertical: 15,
        marginBottom: 30,
        // backgroundColor:"#fcfcfc",
        // marginTop:10,
        gap: 20,
    },
});