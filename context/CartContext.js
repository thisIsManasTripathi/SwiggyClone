import { createContext, useState, useContext } from "react";

export const CartContext = createContext();

function CartProvider({ children }){
    const [cartItems, setCartItems] = useState([]);
    const [cartRestaurant, setCartRestaurant] = useState(null);

    return (
        <CartContext.Provider value={{cartItems, setCartItems, cartRestaurant, setCartRestaurant}}>
            {children}
        </CartContext.Provider>
    )
}
export default CartProvider;