import React, { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
import Item from "../Components/Item/Item";
import "./CSS/Wishlist.css"

const Wishlist = () => {
  const { all_product, wishlist, removeFromWishlist, addToWishlist, getTotalWishlistItem } = useContext(ShopContext);

  const wishlistedProducts = all_product.filter((product) =>
    wishlist.includes(product.id)
  );

  return (
    <div className="wishlist">
      <h2>My Wishlist ❤️</h2>

      {wishlistedProducts.length === 0 ? (
        <p>Your wishlist is empty</p>
      ) : (
        <div className="wishlist-items">
          {wishlistedProducts.map((item) => (
            <Item
              key={item.id}
              {...item}
              isWishlisted={true}
              removeFromWishlist={removeFromWishlist}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;