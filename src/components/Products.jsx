
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {

  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "pubg", price: 50000 },
    { id: 2, name: "Bgmi", price: 20000 },
    { id: 3, name: "Pratik", price: 2000 },
    { id: 4, name: "Keyboard", price: 1500 }
  ];

  return (
    <div>
      <h2></h2>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>

          <button onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;
