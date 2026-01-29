import Product from './Product';
import productsData from './productsData';
import './Product.css';
function App() {
  return (
    <div className="App">
      <h1>Product List</h1>
      <div className="product-list">
        {productsData.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;