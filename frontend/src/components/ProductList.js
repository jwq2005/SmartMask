import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProductList.css';

function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8006/api/products', {
    })
      .then(res => {
        if (!res.ok) throw new Error('网络错误: ' + res.status);
        return res.json();
      })
      .then(result => {
        if (result && Array.isArray(result.data)) {
          setProducts(result.data);
        } else {
          setProducts([]); 
        }
      })
      .catch(err => {
        console.error('加载商品失败', err);
        setProducts([]);
      });
  }, []);

  return (
    <div className="container">
      <h2 className="header">商品列表</h2>
      <div className="list">
        {products.map(product => {
          const stockPercent = Math.min(100, Math.max(0, product.stock));
          return (
            <div
              key={product.productId}
              className="card"
              onClick={() => navigate(`/products/${product.productId}`)}
              role="button"
              tabIndex={0}
              onKeyPress={e => { if (e.key === 'Enter') navigate(`/products/${product.productId}`); }}
            >
              <h3 className="title" title={product.name}>{product.name}</h3>
              <div className="price-stock">
                <span className="price">￥{product.price.toFixed(2)}</span>
                <span className="stock">库存: {product.stock}</span>
              </div>
              <div className="stock-bar-bg">
                <div
                  className="stock-bar-fill"
                  style={{ width: `${stockPercent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProductList;
