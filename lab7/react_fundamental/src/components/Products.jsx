import { useState, useEffect } from 'react';
import '../App.css';

const Products = () => {
    const [products, setProducts] = useState([]);

    // useEffect(() => {
    //     fetch('https://dummyjson.com/products')
    //     .then(res => res.json())
    //     .then(data => setProducts(data.products))
    // }, []);

    const loadProducts = async () => {
        try {
            const response = await fetch('https://dummyjson.com/products');
            const data = await response.json();
            setProducts(data.products);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

  return (
    <section className="products-section" aria-labelledby="products-heading">
      <header className="products-header">
        <div>
          <p className="products-eyebrow">The collection</p>
          <h2 id="products-heading">Find your next favorite</h2>
        </div>
        <p className="products-count">{products.length} products</p>
      </header>
      <div className="products-grid">
        {products.map(product => (
          <article className="product-card" key={product.id}>
            <div className="product-image-wrap">
              <img
                className="product-image"
                src={product.thumbnail}
                alt={product.title}
                loading="lazy"
              />
            </div>
            <div className="product-details">
              <p className="product-brand">{product.brand || 'Featured'}</p>
              <h3 className="product-title">{product.title}</h3>
              <p className="product-description">{product.description}</p>
              <p className="product-price">${product.price.toFixed(2)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Products
