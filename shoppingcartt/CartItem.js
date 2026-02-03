import React from "react";

function CartItem({ item, increment, decrement }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        width: "320px",
        margin: "15px auto",
        backgroundColor: item.quantity > 0 ? "#dbeafe" : "#fff7cd",
      }}
    >
      <h3>{item.name}</h3>
      <p>Price: ${item.price}</p>
      <p>Quantity: {item.quantity}</p>

      <button onClick={() => increment(item.id)}>+</button>
      <button
        onClick={() => decrement(item.id)}
        disabled={item.quantity === 0}
        style={{ marginLeft: "10px" }}
      >
        -
      </button>
    </div>
  );
}

export default CartItem;
