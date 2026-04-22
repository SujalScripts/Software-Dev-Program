import { useState } from "react";

console.log("Products page loaded");

function Products() {
  const [cart, setCart] = useState(() => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error parsing cart:", error);
    return [];
  }
});

  const products = [
    { id: 1, name: "Shoes" },
    { id: 2, name: "T-shirt" },
    { id: 3, name: "Watch" }
  ];

  const addToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  return (
  <div>
    <h2>Products:</h2>

    {products.map((product) => {
      const isInCart = cart.some((item) => item.id === product.id);

      return (
        <div key={product.id}>
          <p>{product.name}</p>

          {isInCart ? (
            <button onClick={() => removeFromCart(product.id)}>
              Remove from Cart ❌
            </button>
          ) : (
            <button onClick={() => addToCart(product)}>
              Add to Cart 🛒
            </button>
          )}
        </div>
      );
    })}

    <h3>Cart Items:</h3>

    {cart.length === 0 ? (
      <p>No items in cart</p>
    ) : (
      cart.map((item) => (
        <p key={item.id}>{item.name}</p>
      ))
    )}
  </div>
);
}

export default Products;