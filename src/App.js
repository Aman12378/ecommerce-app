import products from "./data/products";
import Navbar from "./components/navbar";
import ProductCard  from "./components/ProductsCard";

function App() {
  return (
    <div>
      <Navbar />
      <h1>Products</h1>

      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}

    </div>
  );
}

export default App;