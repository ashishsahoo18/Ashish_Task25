
import { useState } from "react";
import "./App.css";

const shoes = [
  {
    id: 1,
    name: "Nike Air Max",
    price: 4999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
  },
  {
    id: 2,
    name: "Adidas Ultraboost",
    price: 5999,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500",
  },
  {
    id: 3,
    name: "Nike Running Shoes",
    price: 3999,
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500",
  },
  {
    id: 4,
    name: "Classic Sneakers",
    price: 2999,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
  },
];

function App() {
  const [cart, setCart] = useState([]);

  // Add shoe to cart
  const addToCart = (shoe) => {
    const existingItem = cart.find((item) => item.id === shoe.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === shoe.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...shoe, quantity: 1 }]);
    }
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="app">
      <header className="navbar">
        <h1>SHOE<span>HUB</span></h1>
        <h3>My Shopping Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</h3>
      </header>

      <main className="container">
        <section className="products">
          <h2>Explore Our Collection</h2>
          <p>Find your perfect pair of shoes.</p>

          <div className="shoe-grid">
            {shoes.map((shoe) => (
              <div className="shoe-card" key={shoe.id}>
                <img src={shoe.image} alt={shoe.name} />
                <div className="shoe-info">
                  <h3>{shoe.name}</h3>
                  <p>₹{shoe.price.toLocaleString("en-IN")}</p>
                  <button onClick={() => addToCart(shoe)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="cart">
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p className="empty-cart">Your cart is empty!</p>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h4>{item.name}</h4>
                  <p>₹{item.price.toLocaleString("en-IN")}</p>

                  <div className="quantity">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => addToCart(item)}>
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}

          <div className="cart-total">
            <h3>Total: ₹{total.toLocaleString("en-IN")}</h3>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
