import React, { createContext, useEffect, useState } from "react";
import all_product from "../Components/Assets/all_product";
import api from "../API/api";
export const ShopContext = createContext(null);

const getDefaultCart = () => {
    let cart = {};
    for (let index = 0; index < all_product.length + 1; index++) {
        cart[index] = 0;
    }
    return cart;
}

const ShopContextProvider = (props) => {

    const [cartItems, setCartItems] = useState(getDefaultCart());
    const [wishlist, setWishlist] = useState([])

    const addToCart = (productID) => {
        api.get("/cart")
            .then(res => {
                const existing = res.data.find(item => item.productID === productID);

                if (existing) {
                    return api.patch(`/cart/${existing.id}`, {
                        quantity: existing.quantity + 1
                    });
                } else {
                    return api.post("/cart", {
                        productID,
                        quantity: 1
                    });
                }
            })
            .then(() => {
                setCartItems(prev => ({
                    ...prev,
                    [productID]: prev[productID] + 1
                }));
            })
            .catch(err => console.error("Add cart error:", err));
    };
    const fetchwishlist = () => {
        api.get("/wishlist").then((res) => {
            setWishlist(res.data.map(item => item.productID));

        })
            .catch((err) => {
                console.error("Fetch wishlist error", err)
            })
    }
    const fetchCart = () => {
        api.get("/cart")
            .then((res) => {
                const cart = getDefaultCart();

                res.data.forEach(item => {
                    cart[item.productID] = item.quantity;
                });

                setCartItems(cart);
            })
            .catch(err => {
                console.error("Fetch cart error:", err);
            });
    };
    const decreaseQty = (productID) => {
        if (cartItems[productID] === 1) {
            removeItem(productID);
            return;
        }

        setCartItems((prev) => ({
            ...prev,
            [productID]: prev[productID] - 1,
        }));

        api.get("/cart")
            .then((res) => {
                const cartItem = res.data.find(
                    (item) => item.productID === productID
                );

                if (!cartItem) return;

                return api.patch(`/cart/${cartItem.id}`, {
                    quantity: cartItem.quantity - 1,
                });
            })
            .catch((err) => {
                console.error("Decrease qty error:", err);
            });
    };

    const increaseQty = (productID) => {

        setCartItems((prev) => ({
            ...prev,
            [productID]: prev[productID] + 1,
        }));

        // 2️⃣ Update DB quantity
        api.get("/cart")
            .then((res) => {
                const cartItem = res.data.find(
                    (item) => item.productID === productID
                );

                if (!cartItem) return;

                return api.patch(`/cart/${cartItem.id}`, {
                    quantity: cartItem.quantity + 1,
                });
            })
            .catch((err) => {
                console.error("Increase qty error:", err);
            });
    };
    const removeItem = (productID) => {
        api
            .get("/cart")
            .then((res) => {
                const cartItem = res.data.find(
                    (item) => item.id === productID || item.productID === productID
                );

                if (!cartItem) return;

                return api.delete(`/cart/${cartItem.id}`);
            })
            .then(() => {
                setCartItems((prev) => ({
                    ...prev,
                    [productID]: 0,
                }));
            })
            .catch((err) => {
                console.error("Remove item error:", err);
            });
    };
    const removeFromCart = (productID) => {
        api
            .get("/cart")
            .then((res) => {
                const cartItem = res.data.find(
                    (item) => item.id === productID || item.productID === productID
                );

                if (!cartItem) return;

                return api.delete(`/cart/${cartItem.id}`);
            })
            .then(() => {
                setCartItems((prev) => ({
                    ...prev,
                    [productID]: Math.max(prev[productID] - 1, 0),
                }));
            })
            .catch((err) => {
                console.error("Remove cart error:", err);
            });
    };
    const addToWishlist = (productID) => {

        if (wishlist.includes(productID)) return;
        api.post("/wishlist", { productID: productID })
            .then(() => {
                setWishlist(prev => [...prev, productID]);
            })
            .catch((err) => {
                console.error("Add wishlist error:", err);
            })
    };
    const removeFromWishlist = (productID) => {
        api
            .get("/wishlist")
            .then((res) => {
                const wishlistItem = res.data.find(
                    (item) => item.productID === productID
                );

                if (!wishlistItem) return;

                return api.delete(`/wishlist/${wishlistItem.id}`);
            })
            .then(() => {
                setWishlist((prev) => prev.filter((id) => id !== productID));
            })
            .catch((err) => {
                console.error("Remove wishlist error:", err);
            });
    };
    const getTotalWishlistItem = () => {
        return wishlist.length;
    }


    const getTotalCartAmount = () => {
        let totalAmount = 0;

        for (const item in cartItems) {
            if (cartItems[item] > 0) {

                const itemInfo = all_product.find(
                    (product) => product.id === Number(item)
                );

                if (!itemInfo) continue;   // ✅ prevent crash

                totalAmount += cartItems[item] * itemInfo.new_price;
            }
        }

        return totalAmount;
    };
     const clearCart = () => {
        const emptyCart = {};
        for (let i = 0; i < all_product.length + 1; i++) {
            emptyCart[i] = 0;
        }
        setCartItems(emptyCart);
    };
    useEffect(() => {
        fetchwishlist();
        fetchCart();
    }, []);

    const getTotalCartItems = () => {
        let totalItem = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                totalItem += 1;
            }
        }
        return totalItem;
    };

    const contextValue = {
        getTotalCartItems, getTotalCartAmount,
        all_product, cartItems, addToCart, removeFromCart,
        wishlist, removeFromWishlist, addToWishlist, getTotalWishlistItem,
        increaseQty, decreaseQty, removeItem,clearCart
    };
   


    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;