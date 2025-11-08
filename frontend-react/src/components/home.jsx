import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/products/');
        setProducts(response.data);
      } catch (err) {
        setError('Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = async (productId) => {
    try {
      await axios.post('http://localhost:8000/api/cart/', { productId, qty: 1 });
      alert('Product added to cart!');
    } catch (err) {
      alert('Failed to add to cart');
    }
  };

  if (loading) return <div className="container mt-5">Loading...</div>;
  if (error) return <div className="container mt-5">{error}</div>;

  return (
    <div className="container mt-5">
      <h2>Welcome to Ecommerce Kart</h2>
      <p>This is the home page of our ecommerce application.</p>
      <div className="row">
        {products.map(product => (
     <div key={product.id} className="col-md-4 mb-4">
            <div className="card">
             <div className="card-body">
               <h5 className="card-title">{product.name}</h5>
                <p className="card-text">${product.price}</p>
              <button className="btn btn-primary" onClick={() => addToCart(product.id)}>Add to Cart</button>
              </div>
            </div>
         </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
