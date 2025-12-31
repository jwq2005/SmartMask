import React, { useState, useEffect } from 'react';
import './OrderPage.css';

function OrderPage() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [orderIdQuery, setOrderIdQuery] = useState('');
  const [emailQuery, setEmailQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAll, setShowAll] = useState(false);

  const [ratingModalOrder, setRatingModalOrder] = useState(null);
  const [ratingStar, setRatingStar] = useState(0);
  const [ratingContent, setRatingContent] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const token = localStorage.getItem('satoken');

  useEffect(() => {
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
      .then(resData => setUser(resData.data))
      .catch(() => setUser(null));
  }, [token]);

  const fetchRecentOrders = (userId) => {
    setLoading(true);
    fetch(`http://localhost:8002/api/orders/byUser?userId=${userId}`, {
      headers: { 'satoken': token },
    })
      .then(res => {
        console.log('fetchRecentOrders status:', res.status);
        if (!res.ok) throw new Error(`请求失败，状态码 ${res.status}`);
        return res.json();
      })
      .then(resData => {
        console.log('fetchRecentOrders data:', resData);
        const ordersArray = resData.data || [];
        setOrders(ordersArray.map(order => ({ ...order, ratingInfo: order.ratingInfo || null })));
        setShowAll(false);
      })
      .catch(err => {
        console.error('fetchRecentOrders error:', err);
        setError(err.message || '未登录或请求失败');
        setOrders([]);
      })
      .finally(() => setLoading(false));
  };

  const fetchAllOrders = (userId) => {
    setLoading(true);
    fetch(`http://localhost:8002/api/orders/byUser?userId=${userId}&all=true`, {
      headers: { 'satoken': token },
    })
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(resData => {
        const ordersArray = resData.data || [];
        setOrders(ordersArray.map(order => ({ ...order, ratingInfo: order.ratingInfo || null })));
        setShowAll(true);
      })
      .catch(() => {
        setError('未登录或请求失败');
        setOrders([]);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user?.userId) fetchRecentOrders(user.userId);
  }, [user]);

  const searchByOrderId = () => {
    if (!orderIdQuery.trim()) return alert('请输入订单号');
    setLoading(true);
    fetch(`http://localhost:8002/api/orders/${orderIdQuery.trim()}`, {
      headers: { 'satoken': token },
    })
      .then(res => {
        if (!res.ok) throw new Error('订单不存在或未登录');
        return res.json();
      })
      .then(resData => {
        const orderObj = resData.data;
        setOrders(orderObj ? [{ ...orderObj, ratingInfo: orderObj.ratingInfo || null }] : []);
        setShowAll(false);
      })
      .catch(() => {
        setError('未登录或请求失败');
        setOrders([]);
      })
      .finally(() => setLoading(false));
  };

  const searchByEmail = () => {
    console.log('searchByEmail query:', emailQuery, 'userId:', user?.userId);

  if (!emailQuery.trim()) return alert('请输入邮箱');
  setLoading(true);
  fetch(`http://localhost:8002/api/orders/byEmail?email=${encodeURIComponent(emailQuery.trim())}&all=true`, {
    headers: { 'satoken': token },
  })
    .then(res => {
      if (!res.ok) throw new Error();
      return res.json();
    })
    .then(resData => {
      const ordersArray = resData.data || [];
      setOrders(ordersArray.map(order => ({ ...order, ratingInfo: order.ratingInfo || null })));
      setShowAll(false);
    })
    .catch(() => {
      setError('未登录或请求失败');
      setOrders([]);
    })
    .finally(() => setLoading(false));
};


  const submitRating = () => {
    if (ratingStar === 0) return setSubmitError('请选择星级评分');
    if (!ratingContent.trim()) return setSubmitError('请输入评价内容');

    setSubmitLoading(true);
    fetch('http://localhost:8007/api/ratings/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'satoken': token,
      },
      body: JSON.stringify({
        userId: user.userId,
        orderId: ratingModalOrder.orderId,
        productId: ratingModalOrder.product.productId,
        rating: ratingStar,
        content: ratingContent.trim(),
      }),
    })
      .then(res => {
        if (!res.ok) throw new Error('未登录或提交失败');
        return res.text();
      })
      .then(() => {
        alert('评价提交成功');
        setOrders(prev => prev.map(o =>
          o.orderId === ratingModalOrder.orderId
            ? { ...o, ratingInfo: { rating: ratingStar, content: ratingContent.trim() } }
            : o
        ));
        setRatingModalOrder(null);
        setRatingStar(0);
        setRatingContent('');
      })
      .catch(() => setSubmitError('未登录或提交失败'))
      .finally(() => setSubmitLoading(false));
  };

  return (
    <div className="order-container">
      <h2 className="order-header">我的订单{user ? `（用户：${user.name}）` : ''}</h2>

      <div className="order-search-area">
        <div className="order-search-group">
          <input
            type="text"
            placeholder="按订单号查询"
            value={orderIdQuery}
            onChange={e => setOrderIdQuery(e.target.value)}
            className="order-input"
          />
          <button onClick={searchByOrderId} className="order-button">
            立即查询
          </button>
        </div>

        <div className="order-search-group">
          <input
            type="email"
            placeholder="按邮箱查询"
            value={emailQuery}
            onChange={e => setEmailQuery(e.target.value)}
            className="order-input"
          />
          <button onClick={searchByEmail} className="order-button">
            立即查询
          </button>
          {!showAll && user && (
            <button
              className="order-button order-button-margin-left"
              onClick={() => fetchAllOrders(user.userId)}
            >
              查看全部订单
            </button>
          )}
        </div>
      </div>

      {error && <div className="order-error">{error}</div>}
      {loading && <div className="order-loading">查询中...</div>}

      {!loading && orders.length === 0 && !error && (
        <div className="order-empty">暂无订单</div>
      )}

      {!loading && orders.length > 0 && (
        <table className="order-table">
          <thead>
            <tr>
              <th>订单编号</th>
              <th>订单名称</th>
              <th>购买数量</th>
              <th>下单邮箱</th>
              <th>订单状态</th>
              <th>实际支付金额</th>
              <th>订单类型</th>
              <th>支付方式</th>
              <th>订单创建时间</th>
              <th>评价</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.orderId} className="order-row">
                <td>{order.orderId}</td>
                <td>{order.product?.name}</td>
                <td>{order.quantity}</td>
                <td>{order.email}</td>
                <td>{order.status}</td>
                <td>￥{order.totalPrice}</td>
                <td>{order.orderType}</td>
                <td>{order.paymentMethod}</td>
                <td>{new Date(order.createdTime).toLocaleString()}</td>
                <td>
                  {order.ratingInfo ? (
                    <button
                      className="order-button"
                      onClick={() => {
                        setRatingStar(order.ratingInfo.rating);
                        setRatingContent(order.ratingInfo.content);
                        setRatingModalOrder(order);
                      }}
                    >
                      查看评价
                    </button>
                  ) : (
                    <button
                      className="order-button"
                      onClick={() => {
                        setRatingStar(0);
                        setRatingContent('');
                        setRatingModalOrder(order);
                      }}
                    >
                      评价
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {ratingModalOrder && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>
              {ratingModalOrder.ratingInfo
                ? `查看订单 #${ratingModalOrder.orderId} 的评价`
                : `评价订单 #${ratingModalOrder.orderId}`}
            </h3>
            <div style={{ marginBottom: '10px' }}>
              评分：
              {[1, 2, 3, 4, 5].map(i => (
                <span
                  key={i}
                  style={{
                    cursor: ratingModalOrder.ratingInfo ? 'default' : 'pointer',
                    color: i <= ratingStar ? '#f39c12' : '#ccc',
                    fontSize: '24px',
                    userSelect: 'none',
                    marginRight: '4px',
                  }}
                  onClick={() => {
                    if (!ratingModalOrder.ratingInfo) setRatingStar(i);
                  }}
                >
                  ★
                </span>
              ))}
            </div>
            <textarea
              rows="4"
              placeholder="请输入评价内容"
              value={ratingContent}
              onChange={e => {
                if (!ratingModalOrder.ratingInfo) setRatingContent(e.target.value);
              }}
              style={{
                width: '100%',
                borderRadius: '8px',
                padding: '8px',
                resize: 'none',
              }}
              readOnly={!!ratingModalOrder.ratingInfo}
            />
            {submitError && <div style={{ color: 'red', marginTop: '8px' }}>{submitError}</div>}
            <div style={{ marginTop: '12px', textAlign: 'right' }}>
              <button
                onClick={() => setRatingModalOrder(null)}
                className="order-button"
                style={{ marginRight: '10px' }}
              >
                关闭
              </button>
              {!ratingModalOrder.ratingInfo && (
                <button onClick={submitRating} className="order-button" disabled={submitLoading}>
                  {submitLoading ? '提交中...' : '提交'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderPage;
