import React, { useEffect, useState } from 'react'; 
import { useParams } from 'react-router-dom';
import zhifubaoImg from './zhifubao.jpg'; 
import './ProductDetail.css';

function ProductDetail() {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState('');
  const [user, setUser] = useState(null);
  const [showPayModal, setShowPayModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('satoken');

  useEffect(() => {
    fetch(`http://localhost:8006/api/products/${Number(productId)}`, {
    })
      .then(res => {
        if (!res.ok) throw new Error('网络错误: ' + res.status);
        return res.json();
      })
      .then(result => {
        if (result && result.data) {
          setProduct(result.data);
        } else {
          setProduct(null);
        }
      })
      .catch(err => {
        console.error('加载商品失败', err);
        setProduct(null);
      });
  }, [productId]);

  useEffect(() => {
    if (!token) return;

    fetch('http://localhost:8001/api/users/profile', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'satoken': token
      },
    })
      .then(res => {
        if (!res.ok) throw new Error('未登录或请求失败');
        return res.json();
      })
      .then(resData => {
        const u = resData.data;
        setUser(u);
        if (u && u.email) setEmail(u.email);
      })
      .catch(err => {
        setUser(null);
        console.error('获取用户信息失败', err);
      });
  }, [token]);

  const handleBuyClick = () => {
    if (!user) {
      alert('请先登录');
      return;
    }
    if (!email) {
      alert('请输入邮箱地址');
      return;
    }
    if (!product || quantity < 1 || quantity > product.stock) {
      alert('购买数量不正确');
      return;
    }
    setShowPayModal(true);
  };

  const handleConfirmPay = () => {
    setLoading(true);
    fetch(
      `http://localhost:8002/api/orders/submit?productId=${Number(productId)}&quantity=${quantity}&email=${encodeURIComponent(email)}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'satoken': token
        },
      }
    )
      .then(res => res.text())
      .then(msg => {
        setLoading(false);
        if (msg.includes('成功')) {
          alert('支付成功！');
          setProduct(prev => ({
            ...prev,
            stock: prev.stock - quantity,
          }));
          setShowPayModal(false);
        } else {
          alert('支付失败：' + msg);
        }
      })
      .catch(err => {
        setLoading(false);
        console.error('购买失败:', err);
        alert('购买失败，请重试。');
      });
  };

  const handleCancelPay = () => {
    setShowPayModal(false);
  };

  if (!product) return <div className="loading">加载中...</div>;

  return (
    <div className="product-detail-container">
      <div className="product-card">
        <h2 className="product-title">{product.name}</h2>

        {product.image && (
          <img src={product.image} alt={product.name} className="product-image" />
        )}

        <p className="product-price">价格: ￥{product.price?.toFixed(2)}</p>
        <p className="product-stock">库存剩余: {product.stock}</p>
        <p className="product-description">{product.description}</p>

        <div className="form-group">
          <label>
            购买数量:
            <input
              type="number"
              value={quantity}
              min={1}
              max={product.stock}
              onChange={e =>
                setQuantity(Math.min(product.stock, Math.max(1, Number(e.target.value))))
              }
            />
          </label>
        </div>

        <div className="form-group">
          <label>
            收件邮箱:
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="请输入邮箱"
            />
          </label>
        </div>

        <button className="buy-button" onClick={handleBuyClick}>
          立即购买（支付宝PC端）
        </button>
      </div>

      {showPayModal && (
        <div className="pay-modal-overlay">
          <div className="pay-modal">
            <h3>请扫码支付</h3>
            <img
              src={zhifubaoImg}
              alt="支付二维码"
              className="qr-code-image"
            />
            <div className="pay-modal-buttons">
              <button onClick={handleCancelPay} disabled={loading}>
                取消
              </button>
              <button onClick={handleConfirmPay} disabled={loading}>
                {loading ? '支付中...' : '确认支付'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetail;
