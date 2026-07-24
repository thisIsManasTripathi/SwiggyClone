import { createContext, useState, useEffect, useContext } from "react";
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

export const UserContext = createContext();

function UserProvider({ children }) {
    const [appUser, setAppUser] = useState(null);
    const [currentOrder, setCurrentOrder] = useState(null);

    useEffect(() => {
        // console.log("app user UE ran")
        const findAndSetUser = async (uid) => {
            // console.log(uid)
            const user = await firestore().collection("users").doc(uid).get();
            // console.log(user.data())
            setAppUser({...user.data(), userId: uid});
            // console.log("blah : ",appUser)
        }
        findAndSetUser(auth().currentUser.uid);
    }, [])

    return (
        <UserContext.Provider value={{ appUser, setAppUser }}>
            {children}
        </UserContext.Provider>
    )
}
export default UserProvider;