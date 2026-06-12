import React, { useContext } from "react";
import "./CartItems.css";
import { ShopContext } from "../../Context/ShopContext";
import remove_icon from "../Assets/cart_cross_icon.png";
import { useNavigate } from "react-router-dom";

const CartItems = () => {
  const {
    getTotalCartAmount,
    all_product,
    cartItems,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useContext(ShopContext);
 const navigate = useNavigate();
  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className="cartitems-format cartitems-format-main">
                <img src={e.image} alt="" className="carticon-product-icon" />
                <p>{e.name}</p>
                <p>${e.new_price}</p>

                {/* ✅ QTY CONTROL */}
                <div className="cart-qty-control">
                  <button onClick={() => decreaseQty(e.id)}>−</button>
                  <span>{cartItems[e.id]}</span>
                  <button onClick={() => increaseQty(e.id)}>+</button>
                </div>

                <p>${e.new_price * cartItems[e.id]}</p>

                <img
                  className="cartitems-remove-icon"
                  src={remove_icon}
                  onClick={() => removeItem(e.id)}
                  alt=""
                />
              </div>
              <hr />
            </div>
          );
        }
        return null;
      })}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>

          <div className="cartitems-total-item">
            <p>Subtotal</p>
            <p>${getTotalCartAmount()}</p>
          </div>
          <hr />

          <div className="cartitems-total-item">
            <p>Shipping Fee</p>
            <p>Free</p>
          </div>
          <hr />

          <div className="cartitems-total-item">
            <h3>Total</h3>
            <h3>${getTotalCartAmount()}</h3>
          </div>

          <button
            onClick={() => navigate("/checkout")}
            className="checkout-btn"
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItems;