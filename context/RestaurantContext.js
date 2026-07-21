import { createContext, useState, useEffect, useContext } from "react";
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { UserContext } from "./UserContext";

export const RestaurantContext = createContext();

function RestaurantProvider({ children }) {
    const [appRestaurant, setAppRestaurant] = useState(null);
    const { appUser } = useContext(UserContext);

    useEffect(() => {

        if (!appUser) return;

        // console.log("app Restaurant UE ran")
        const findAndSetRestaurant = async (uid) => {
            // console.log("res func ran with : ",uid);
            const restaurants = await firestore().collection("restaurants").where('ownerId', '==', uid).get();
            // console.log(Restaurant.data())
            // console.log("res fetched", restaurants);


            setAppRestaurant({...restaurants.docs[0].data(), restaurantId: restaurants.docs[0].id});

            // console.log("blah : ", appRestaurant);
        }
        if (appUser.role === "owner") {
            // console.log("owner if exctd")
            findAndSetRestaurant(appUser.userId);
            // console.log("owner if exctdddd")

        }
    }, [appUser])

    // if (!appUser) {
        
    // }
    
    return (
        <RestaurantContext.Provider value={{ appRestaurant, setAppRestaurant }}>
            {children}
        </RestaurantContext.Provider>
    )
}
export default RestaurantProvider;