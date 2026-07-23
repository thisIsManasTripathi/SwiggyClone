import { createNativeStackNavigator }
from "@react-navigation/native-stack";

import ProfileScreen from "../screens/ProfileScreen";
import ProfileEditScreen from "../screens/ProfileEditScreen";
import OwnerDashBoardScreen from "../screens/OwnerDashboardScreen";
import RestaurantDetailsScreen from "../screens/RestaurantDetailsScreen";
import RestaurantEditDetailsScreen from "../screens/RestaurantEditDetailsScreen";
import MenuSuperScreen from "../screens/MenuSuperScreen";
import MenuItemEditScreen from "../screens/MenuItemEditScreen";
import OrdersScreen from "../screens/OrdersScreen";

const Stack = createNativeStackNavigator();

export default function OwnerStack() {
    console.log("Owner stack rendered")
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="Dashboard"
        component={OwnerDashBoardScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="RestaurantDetails"
        component={RestaurantDetailsScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="RestaurantEditDetails"
        component={RestaurantEditDetailsScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="MenuEdit"
        component={MenuSuperScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="MenuItemEdit"
        component={MenuItemEditScreen}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="Orders"
        component={OrdersScreen}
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
        name="EditProfile"
        component={ProfileEditScreen}
        options={{
          headerShown: false
        }}
      />

    </Stack.Navigator>
  );
}