import { createContext, useState, useContext } from "react";

export const CartContext = createContext();

function CartProvider({ children }){
    const [cartItems, setCartItems] = useState([]);
    const [cartRestaurant, setCartRestaurant] = useState(null);

    function findTotalCartAmount(){
        let total = 0;
        cartItems.forEach(item => {
            total += (item.price*item.quantity);
        });
        return total;
    }

    return (
        <CartContext.Provider value={{cartItems, setCartItems, cartRestaurant, setCartRestaurant, findTotalCartAmount}}>
            {children}
        </CartContext.Provider>
    )
}
export default CartProvider;