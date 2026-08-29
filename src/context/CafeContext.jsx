// 1.cafecontext, cafeprovider

import { createContext, useEffect, useState } from "react";
import menuData from "../data/menuData";


export const CafeContext = createContext();

export const CafeProvider = ({ children }) => {

    //set cartitems into array when it get refresh
    const [cartItem, setCartItem] = useState(JSON.parse(localStorage.getItem("cart")));
    // const [cartItem, setCartItem] = useState([]);
    let subtotal;


    //store cart items when changed
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItem));
    }, [cartItem]);

    //add to cart
    const addToCart = (item) => {

        const cartItemFound = cartItem.find(val => val.id === item.id);

        if (cartItemFound) {
            const updateCart = cartItem.map((value) => {
                if (value.id === item.id) {
                    return ({
                        ...value,
                        qty: value.qty + 1
                    })
                }
                return value;
            });
            setCartItem(updateCart);
        } else {
            setCartItem([...cartItem, {
                id: item.id,
                qty: 1
            }]);
        }
    }

    //remove from cart
    const removeCartItem = (id) => {
        const updateCart = cartItem.filter(value => value.id != id);
        setCartItem(updateCart);
    }

    //handle decrease
    const decreaseQuantity = (item) => {
        //find which item has to remove from cart
        const cartItemFound = cartItem.find(val => val.id === item.id);
        //decrease quantity from cartItemArray 
        if (cartItemFound.qty > 0) {
            let updateCart = cartItem.map(value => {
                if (value.id === item.id) {
                    return (
                        {
                            ...value,
                            qty: value.qty - 1
                        }
                    )
                }
                return value;
            })
            updateCart = updateCart.filter(val => (val.qty !== 0));
            setCartItem(updateCart);
        }
    }

    //calculate subtotal
    subtotal = cartItem.reduce((sum, item) => {
        const data = menuData.find(val => val.id === item.id);
        return sum + data.price * item.qty;
    },0)



    return (
        <CafeContext.Provider
            value={{
                cartItem,
                setCartItem,
                addToCart,
                removeCartItem,
                decreaseQuantity,
                subtotal
            }}>
            {children}
        </CafeContext.Provider>
    )

}