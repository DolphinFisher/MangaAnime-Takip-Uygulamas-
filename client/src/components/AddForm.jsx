import React, { useState } from 'react';
import axios from 'axios';

const AddForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    anime_id: '',
    title: '',
    son_izlenen_bolum: 0,
    durum: 'izleniyor',
    puan: 0,
    type: 'anime'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Generate a random ID if not provided (simple client-side logic for demo)
    const payload = {
      ...formData,
      anime_id: formData.anime_id || Date.now().toString(),
      son_izlenen_bolum: Number(formData.son_izlenen_bolum),
      puan: Number(formData.puan)
    };

    try {
      await axios.post('http://localhost:3001/api/watched', payload);
      onAdd(); // Refresh parent
      setFormData({
        anime_id: '',
        title: '',
        son_izlenen_bolum: 0,
        durum: 'izleniyor',
        puan: 0,
        type: 'anime'
      });
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Hata oluştu!');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md mb-6">
      <h2 className="text-lg font-bold mb-4">Yeni Ekle</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="title"
          placeholder="Anime/Manga Adı"
          value={formData.title}
          onChange={handleChange}
          className="border p-2 rounded w-full"
          required
        />
        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        >
          <option value="anime">Anime</option>
          <option value="manga">Manga</option>
        </select>
        <div className="flex gap-2">
          <input
            type="number"
            name="son_izlenen_bolum"
            placeholder="Son Bölüm"
            value={formData.son_izlenen_bolum}
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <input
            type="number"
            name="puan"
            placeholder="Puan (1-10)"
            value={formData.puan}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            max="10"
            min="0"
          />
        </div>
        <select
          name="durum"
          value={formData.durum}
          onChange={handleChange}
          className="border p-2 rounded w-full"
        >
          <option value="izleniyor">İzleniyor</option>
          <option value="izlendi">İzlendi</option>
          <option value="planlanıyor">Planlanıyor</option>
        </select>
      </div>
      <button type="submit" className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 w-full">
        Kaydet
      </button>
    </form>
  );
};

export default AddForm;
