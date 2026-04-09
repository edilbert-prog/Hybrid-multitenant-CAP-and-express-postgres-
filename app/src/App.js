import React, { useState } from "react";
import { apiFetch } from "./api";

function App() {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [orders, setOrders] = useState([]);

  //////////////////////////////////////////////////////
  // ➕ CREATE ORDER
  //////////////////////////////////////////////////////
  const createOrder = async () => {
    try {
      await apiFetch("/backend/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          amount: Number(amount)
        })
      });

      alert("Order created!");

      setTitle("");
      setAmount("");

      loadOrders();

    } catch (err) {
      console.error(err);
      alert("Failed to create order");
    }
  };

  //////////////////////////////////////////////////////
  // 📦 LOAD ORDERS
  //////////////////////////////////////////////////////
  const loadOrders = async () => {
    try {
      const data = await apiFetch("/backend/orders");
      setOrders(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load orders");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      <h1>Orders App</h1>

      <hr />

      <h2>Create Order</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <br /><br />

      <button onClick={createOrder}>Create Order</button>

      <hr />

      <h2>Orders</h2>

      <button onClick={loadOrders}>View Orders</button>

      <ul>
        {orders.map(order => (
          <li key={order.ID}>
            {order.title} - ${order.amount}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;