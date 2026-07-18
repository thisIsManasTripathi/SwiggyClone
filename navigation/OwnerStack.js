import { createNativeStackNavigator }
from "@react-navigation/native-stack";

import ProfileScreen from "../screens/ProfileScreen";
import ProfileEditScreen from "../screens/ProfileEditScreen";
import OwnerDashBoardScreen from "../screens/OwnerDashboardScreen";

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