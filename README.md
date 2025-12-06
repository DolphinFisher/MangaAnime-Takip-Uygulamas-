# Manga/Anime Takip Uygulaması
 
 Bu proje, izlediğiniz manga ve animeleri takip etmenizi ve favorilerinizi yönetmenizi sağlayan tam yığın (full-stack) bir web uygulamasıdır.
 
 ## Özellikler
 
 - **İzleme Takibi:** Bölüm, puan ve durum (izlendi/izleniyor) bilgileriyle kayıt.
 - **Favoriler:** Favori serileri notlarla birlikte kaydetme.
 - **JSON Veritabanı:** Tüm veriler yerel bir JSON dosyasında (`server/data/db.json`) saklanır.
 - **Yedekleme:** Verilerinizi JSON formatında tek tıkla indirebilirsiniz.
 
 ## Kurulum ve Çalıştırma
 
 Bu proje iki parçadan oluşur: `server` (Backend) ve `client` (Frontend). İkisini de çalıştırmanız gerekir.
 
 ### 1. Sunucuyu (Backend) Başlatma
 
 ```bash
 cd server
 npm install
 npm start
 ```
 Sunucu `http://localhost:3001` adresinde çalışacaktır.
 
 ### 2. Arayüzü (Frontend) Başlatma
 
 Yeni bir terminal açın ve:
 
 ```bash
 cd client
 npm install
 npm run dev
 ```
 Uygulama `http://localhost:5173` adresinde açılacaktır.
 
 ## Teknolojiler
 
 - **Backend:** Node.js, Express
 - **Frontend:** React, Vite, Tailwind CSS
 - **Veri:** JSON
