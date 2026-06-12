import React, { useRef } from "react";
import { useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import "./CSS/ordersuccess.css";
import { useContext, useEffect } from "react";
import { ShopContext } from "../Context/ShopContext";

const OrderSuccess = () => {
  const location = useLocation();
  const { cartProducts = [], totalAmount = 0 } = location.state || {};

  const orderId = useRef("ORD" + Math.floor(Math.random() * 1000000));

  const { clearCart } = useContext(ShopContext);

  useEffect(() => {
    clearCart();

    
    fetch("http://localhost:5000/cart")
      .then(res => res.json())
      .then(data => {
        data.forEach(item => {
          fetch(`http://localhost:5000/cart/${item.id}`, {
            method: "DELETE"
          });
        });
      });

  }, []);
  const generateInvoice = () => {
    const doc = new jsPDF();

    let y = 20;
    let total = 0;

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("INVOICE", 105, y, { align: "center" });

    y += 10;
    doc.line(20, y, 190, y);

    y += 10;
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");

    doc.text(`Order ID: ${orderId.current}`, 20, y);
    y += 6;
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, y);

    y += 12;

    // Table Header
    doc.setFont("helvetica", "bold");
    doc.text("Item", 20, y);
    doc.text("Qty", 120, y);
    doc.text("Price", 145, y);
    doc.text("Amount", 170, y);

    y += 3;
    doc.line(20, y, 190, y);
    y += 8;

    doc.setFont("helvetica", "normal");

    cartProducts.forEach((item) => {
      const amount = item.price * item.qty;
      total += amount;

     
      const itemName = doc.splitTextToSize(item.name, 90);

      doc.text(itemName, 20, y);
      doc.text(String(item.qty), 120, y, { align: "right" });
      doc.text(`₹${item.price}`, 145, y, { align: "right" });
      doc.text(`₹${amount}`, 190, y, { align: "right" });

      y += 8;

      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    y += 5;
    doc.line(20, y, 190, y);

    y += 10;
    doc.setFont("helvetica", "bold");
    doc.text("Total:", 145, y);
    doc.text(`₹${total}`, 190, y, { align: "right" });

    y += 15;
    doc.setFontSize(10);
    doc.setFont("helvetica", "italic");
    doc.text("Thank you for shopping with us!", 105, y, { align: "center" });

    doc.save(`Invoice_${orderId.current}.pdf`);
  };
  return (
    <div className="order-success">
      <h1>🎉 Order Placed Successfully!</h1>
      <p>Your order has been confirmed.</p>

      <div className="order-box">
        <p><strong>Order ID:</strong> {orderId.current}</p>
        <p><strong>Total Amount:</strong> ${Number(totalAmount).toFixed(2)}</p>
      </div>

      <button className="invoice-btn" onClick={generateInvoice}>
        Download Invoice
      </button>
    </div>
  );
};

export default OrderSuccess;