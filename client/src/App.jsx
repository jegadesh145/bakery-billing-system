import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const bakeryItems = [
    {
      id: 1,
      name: "Veg Puff",
      price: 20,
    },
    {
      id: 2,
      name: "Chicken Puff",
      price: 35,
    },
    {
      id: 3,
      name: "Black Forest Cake",
      price: 120,
    },
    {
      id: 4,
      name: "Cool Drinks",
      price: 40,
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {

    const existingItem = cart.find(
      (cartItem) => cartItem.id === item.id
    );

    if (existingItem) {

      const updatedCart = cart.map((cartItem) =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: cartItem.quantity + 1,
            }
          : cartItem
      );

      setCart(updatedCart);

    } else {

      setCart([
        ...cart,
        {
          ...item,
          quantity: 1,
        },
      ]);

    }
  };

  const increaseQuantity = (id) => {

    const updatedCart = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    setCart(updatedCart);
  };

  const decreaseQuantity = (id) => {

    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    setCart(updatedCart);
  };

  const totalAmount = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  // SAVE ORDER FUNCTION
  const saveOrder = async () => {

    try {

      const orderData = {
        items: cart,
        totalAmount: totalAmount,
      };

      const response = await axios.post(
        "http://localhost:5000/save-order",
        orderData
      );

      alert(response.data.message);

      setCart([]);

    } catch (error) {

      console.log(error);

      alert("Failed To Save Order");

    }
  };

  return (
    <div className="container">

      <h1 className="title">
        Bakery Billing System
      </h1>

      <h2>Bakery Items</h2>

      <div className="items-container">

        {bakeryItems.map((item) => (

          <div className="card" key={item.id}>

            <h3>{item.name}</h3>

            <p>₹ {item.price}</p>

            <button onClick={() => addToCart(item)}>
              Add To Cart
            </button>

          </div>

        ))}

      </div>

      <div className="cart">

        <h2>Cart</h2>

        {cart.length === 0 ? (

          <p>No items in cart</p>

        ) : (

          cart.map((item) => (

            <div className="cart-item" key={item.id}>

              <h3>{item.name}</h3>

              <p>Price: ₹ {item.price}</p>

              <button
                className="quantity-btn"
                onClick={() => decreaseQuantity(item.id)}
              >
                -
              </button>

              <span style={{ margin: "10px" }}>
                {item.quantity}
              </span>

              <button
                className="quantity-btn"
                onClick={() => increaseQuantity(item.id)}
              >
                +
              </button>

            </div>

          ))

        )}

        <div className="total">
          Total Amount: ₹ {totalAmount}
        </div>

        <button onClick={saveOrder}>
          Generate Bill
        </button>

      </div>

    </div>
  );
}

export default App;