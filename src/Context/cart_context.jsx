import { createContext, useReducer, useContext, useEffect } from "react";
import reducer from "../reducers/cartReducer";

const CartContext = createContext();

function getLocalCartData() {
    const localCartData = JSON.parse(localStorage.getItem('cart')) || [];

   
    if (localCartData && Array.isArray(localCartData)) {
        return localCartData;
    }

    return []; 
}

const initialState = {
    cart: getLocalCartData(),
    total_item: "",
    total_price: "",
    shipping_fee: 5000,
};

const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    const addToCart = (id, color, amount, product) => {
        dispatch({ type: "ADD_TO_CART", payload: { id, color, amount, product } });
    };


    const setDecrease = (id) => {
        dispatch({ type: "SET_DECREMENT", payload: id });
    };

    const setIncrease = (id) => {
        dispatch({ type: "SET_INCREMENT", payload: id });
    };

    const removeItem = (id) => {
        dispatch({ type: "REMOVE_ITEM", payload: id });
    };

    const clearCart = () => {
        dispatch({ type: "CLEAR_CART" });
    };

  
    useEffect(() => {
        dispatch({ type: "CART_TOTAL_PRICE" });
        dispatch({ type: "CART_TOTAL_ITEM" });
        localStorage.setItem("RanuCart", JSON.stringify(state.cart));
    }, [state.cart]);

    return (
        <CartContext.Provider
            value={{
                ...state,
                addToCart,
                removeItem,
                clearCart,
                setDecrease,
                setIncrease,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

const useCartContext = () => {
    return useContext(CartContext);
};

export { CartProvider, useCartContext };
