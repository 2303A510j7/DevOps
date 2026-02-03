import React, { useState } from "react";
import CartItem from "./CartItem";

function Cart() {
  const [items, setItems] = useState([
    { id: 1, name: "Laptop", price: 800, quantity: 0 },
    { id: 2, name: "Headphones", price: 150, quantity: 0 },
    { id: 3, name: "Keyboard", price: 70, quantity: 0 },
    { id: 4, name: "Mouse", price: 40, quantity: 0 },
    { id: 5, name: "Smart Watch", price: 200, quantity: 0 },
    { id: 6, name: "USB Drive", price: 25, quantity: 0 },
  ]);

  const increment = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrement = (id) => {
    setItems(
      items.map((item) =>
        item.id === id && item.quantity > 0
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Shopping Cart</h1>

      {items.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          increment={increment}
          decrement={decrement}
        />
      ))}

      <h2>Total Price: ${totalPrice}</h2>
    </div>
  );
}

export default Cart;
