import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AddForm from '../components/AddForm';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/data');
      setItems(response.data.izlenenler || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Silmek istediğinize emin misiniz?')) {
      try {
        await axios.delete(`http://localhost:3001/api/watched/${id}`);
        fetchData();
      } catch (error) {
        console.error('Error deleting:', error);
      }
    }
  };

  const addToFavorites = async (item) => {
    try {
      await axios.post('http://localhost:3001/api/favorites', {
        anime_id: item.anime_id,
        title: item.title,
        kategori: item.type,
        notlar: ''
      });
      alert('Favorilere eklendi!');
    } catch (error) {
      alert(error.response?.data?.error || 'Hata oluştu');
    }
  };

  if (loading) return <div className="p-4 text-center">Yükleniyor...</div>;

  return (
    <div className="container mx-auto p-4">
      <AddForm onAdd={fetchData} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.anime_id} className="bg-white rounded shadow p-4 relative border-l-4 border-blue-500">
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <div className="text-gray-600 mb-2">
              <span className="bg-gray-200 px-2 py-1 rounded text-sm mr-2">{item.type}</span>
              <span className={`px-2 py-1 rounded text-sm text-white ${
                item.durum === 'izlendi' ? 'bg-green-500' : 
                item.durum === 'izleniyor' ? 'bg-blue-500' : 'bg-yellow-500'
              }`}>
                {item.durum}
              </span>
            </div>
            <p><strong>Bölüm:</strong> {item.son_izlenen_bolum}</p>
            <p><strong>Puan:</strong> {item.puan}/10</p>
            <p className="text-xs text-gray-400 mt-2">Son Güncelleme: {item.tarih}</p>
            
            <div className="mt-4 flex justify-between">
              <button 
                onClick={() => addToFavorites(item)}
                className="text-yellow-500 hover:text-yellow-600"
              >
                ★ Favorilere Ekle
              </button>
              <button 
                onClick={() => handleDelete(item.anime_id)}
                className="text-red-500 hover:text-red-600"
              >
                Sil
              </button>
            </div>
          </div>
        ))}
      </div>
      {items.length === 0 && (
        <p className="text-center text-gray-500 mt-10">Henüz kayıt bulunmuyor.</p>
      )}
    </div>
  );
};

export default Dashboard;
