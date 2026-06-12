import React, { useContext } from "react";
import './Item.css'
import { Link } from 'react-router-dom';
import { ShopContext } from "../../Context/ShopContext";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";


const Item = (props) => {
  const { id, name, image, new_price, old_price } = props;
  const {
    addToCart,
    wishlist,
    addToWishlist,
    removeFromWishlist
  } = useContext(ShopContext);

  const isWishlisted = wishlist.includes(id);

  return (
    <div className='item'>
      <Link to={`/product/${props.id}`}><img onClick={window.scrollTo(0, 0)} src={props.image} alt="" /></Link>
      <p>{props.name}</p>
      <div className="item-bottom">

        <div className="item-prices">
          <div className="item-price-new">${new_price}</div>
          <div className="item-price-old">${old_price}</div>
        </div>

        <div className="item-actions">
          <ShoppingCartIcon
            className="cart-icon"
            onClick={() => addToCart(id)}
          />

          <FavoriteIcon
            className="wishlist-icon"
            onClick={() =>
              isWishlisted
                ? removeFromWishlist(id)
                : addToWishlist(id)
            }
            style={{ color: isWishlisted ? "red" : "gray" }}
          />
        </div>

      </div>
    </div>

  )
}

export default Item
