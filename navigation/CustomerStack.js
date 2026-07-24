import { createNativeStackNavigator }
from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import RestaurantScreen from "../screens/RestaurantScreen";
import SearchScreen from "../screens/SearchScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CartScreen from "../screens/CartScreen";
import ProfileEditScreen from "../screens/ProfileEditScreen";
import OwnerRegistrationScreen from "../screens/OwnerRegistrationScreen";
import OrderHistoryScreen from "../screens/OrdersHistoryScreen";
import OrderDetailsScreen from "../screens/OrderDetailsScreen";

const Stack = createNativeStackNavigator();

export default function CustomerStack() {
    console.log("Customer stack rendered")
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="Restaurant"
        component={RestaurantScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="Checkout"
        component={CartScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="EditProfile"
        component={ProfileEditScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="OrderHistory"
        component={OrderHistoryScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="OrderDetails"
        component={OrderDetailsScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="OwnerRegistration"
        component={OwnerRegistrationScreen}
        options={{
          headerShown: false
        }}
      />
    </Stack.Navigator>
  );
}