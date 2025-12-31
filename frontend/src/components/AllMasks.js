import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AllMask.css';

const AllMask = () => {
  const navigate = useNavigate();
  const [masks, setMasks] = useState([]);
  const [newMaskName, setNewMaskName] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchMasks = () => {
    setLoading(true);
    fetch('http://localhost:8004/mask')
      .then(res => {
        if (!res.ok) throw new Error('网络错误，无法获取面具列表');
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) {
          setMasks(data);
        } else if (Array.isArray(data.data)) {
          setMasks(data.data);
        } else {
          setMasks([]);
        }
      })
      .catch(err => {
        console.error(err);
        alert('获取面具列表失败：' + err.message);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    document.title = "全部面具列表";
    fetchMasks();
  }, []);

  const handleMaskClick = (id) => {
    navigate(`/chat/${id}`);
  };

  const handleEditMask = (id) => {
    const newName = prompt("请输入新的面具名称");
    if (!newName) return;
    fetch(`http://localhost:8004/mask/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ maskName: newName }),
    })
      .then(res => {
        if (!res.ok) throw new Error('更新失败');
        fetchMasks();
      })
      .catch(err => alert('更新面具失败：' + err.message));
  };

  const handleAddMask = () => {
    if (!newMaskName.trim()) return alert('请输入面具名称');
    fetch('http://localhost:8004/mask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ maskName: newMaskName }),
    })
      .then(res => {
        if (!res.ok) throw new Error('新增失败');
        return res.json();
      })
      .then(() => {
        setNewMaskName('');
        fetchMasks();
      })
      .catch(err => alert('新增面具失败：' + err.message));
  };

const handleDeleteMask = (id) => {
  if (!window.confirm('确定删除该面具吗？')) return;
  fetch(`http://localhost:8004/mask/${id}`, {
    method: 'DELETE',
  })
    .then(res => {
      if (!res.ok) throw new Error('网络错误');
      return res.json(); 
    })
    .then(data => {
      if (data.code === 200) {
        fetchMasks();  
      } else {
        alert('删除失败：' + data.message);
      }
    })
    .catch(err => alert('删除面具失败：' + err.message));
};


  return (
    <div className="allmask">
      <h2>面具管理</h2>

      <div className="input-group top-input">
        <input
          type="text"
          placeholder="输入新面具名称"
          value={newMaskName}
          onChange={(e) => setNewMaskName(e.target.value)}
        />
        <button className="add-btn" onClick={handleAddMask}>新增面具</button>
      </div>

      {loading && <p className="loading-text">加载中...</p>}
      {!loading && (!Array.isArray(masks) || masks.length === 0) && <p className="empty-text">暂无面具</p>}

      <div className="mask-grid">
        {Array.isArray(masks) && masks.map(mask => (
          <div key={mask.maskId} className="mask-card">
            <div className="mask-name" onClick={() => handleMaskClick(mask.maskId)}>
              {mask.maskName || `面具${mask.maskId}`}
            </div>
            <div className="card-buttons">
              <button className="edit-btn" onClick={() => handleEditMask(mask.maskId)}>修改</button>
              <button className="delete-btn" onClick={() => handleDeleteMask(mask.maskId)}>删除</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllMask;
