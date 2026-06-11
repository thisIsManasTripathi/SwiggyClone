import { Text } from "react-native-gesture-handler";
import { menu } from "../db/menu"
import { restaurants } from "../db/restaurants";

export default function RestaurantScreen({ route }) {
    const restaurantMenu = menu[route.params.restaurantId];
    const restaurantDetail = restaurants.find(item => item.id === route.params.restaurantId)
    return (
        <Text>{restaurantDetail.name}</Text>
    );
}