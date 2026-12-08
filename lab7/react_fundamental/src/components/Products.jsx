import { useState, useEffect } from 'react';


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
    <div>
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <image src={product.thumbnail} alt={product.title} />
          <p>{product.description}</p>
          <p>{product.brand}</p>
          <p>${product.price.toFixed(2)}</p>
        </div>
      ))}
    </div>
  )
}

export default Products
