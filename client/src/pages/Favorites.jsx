import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/data');
      setFavorites(response.data.favoriler || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching favorites:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemove = async (id) => {
    if (window.confirm('Favorilerden çıkarmak istiyor musunuz?')) {
      try {
        await axios.delete(`http://localhost:3001/api/favorites/${id}`);
        fetchFavorites();
      } catch (error) {
        console.error('Error removing favorite:', error);
      }
    }
  };

  if (loading) return <div className="p-4 text-center">Yükleniyor...</div>;

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">Favorilerim</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favorites.map((fav) => (
          <div key={fav.anime_id} className="bg-white rounded shadow p-4 border-l-4 border-yellow-500">
            <h3 className="text-xl font-bold mb-2">{fav.title}</h3>
            <p className="text-gray-600"><strong>Kategori:</strong> {fav.kategori}</p>
            <p className="mt-2 text-sm italic">"{fav.notlar || 'Not eklenmemiş.'}"</p>
            <p className="text-xs text-gray-400 mt-4">Eklenme: {fav.eklenme_tarihi}</p>
            
            <button 
              onClick={() => handleRemove(fav.anime_id)}
              className="mt-4 text-red-500 hover:text-red-600 text-sm"
            >
              Favorilerden Çıkar
            </button>
          </div>
        ))}
      </div>
      
      {favorites.length === 0 && (
        <p className="text-center text-gray-500 mt-10">Henüz favori eklemediniz.</p>
      )}
    </div>
  );
};

export default Favorites;
