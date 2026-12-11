# TaskFlow API

Node.js ve Express.js ile geliştirilmiş, görevleri JSON dosyasında saklayan basit bir **Görev ve Proje Yönetim Sistemi REST API**'si.
Software Persona Mesleki Gelişim Programı, Backend Geliştirme bitirme projesidir.

Proje tanıtım dokümanı: [docs/PROJE_TANITIM.md](docs/PROJE_TANITIM.md)

## Gereksinimler

- Node.js 18 veya üzeri (Node.js 24 ile test edildi)
- npm

## Kurulum ve Çalıştırma

```bash
git clone https://github.com/0furkancolak/taskflow-api.git
cd taskflow-api
npm install
npm start
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır. Farklı bir port için: `PORT=4000 npm start`.

Geliştirme sırasında dosya değiştikçe sunucuyu yeniden başlatmak için: `npm run dev`.

## Endpoint'ler

| Method | Endpoint      | Açıklama           | Başarılı yanıt |
|--------|---------------|--------------------|----------------|
| POST   | `/tasks`      | Görev ekleme       | 201 Created    |
| GET    | `/tasks`      | Görevleri listeleme| 200 OK         |
| GET    | `/tasks/:id`  | Görev detayı       | 200 OK         |
| PUT    | `/tasks/:id`  | Görev güncelleme   | 200 OK         |
| DELETE | `/tasks/:id`  | Görev silme        | 204 No Content |

Bulunamayan görev için `404 Not Found` döner.

## Postman ile Test

1. Postman'da **Import** ile `docs/TaskFlow.postman_collection.json` dosyasını içe aktarın.
2. Sunucu çalışırken istekleri sırasıyla (1'den 5'e) gönderin.

### Test Ekran Görüntüleri

| İşlem | Ekran görüntüsü |
|-------|-----------------|
| Görev ekleme (POST, 201) | ![POST](docs/postman-ekran-goruntuleri/01_gorev_ekleme_POST.png) |
| Görev listeleme (GET, 200) | ![GET liste](docs/postman-ekran-goruntuleri/02_gorev_listeleme_GET.png) |
| Görev detayı (GET, 200) | ![GET detay](docs/postman-ekran-goruntuleri/03_gorev_detayi_GET.png) |
| Görev güncelleme (PUT, 200) | ![PUT](docs/postman-ekran-goruntuleri/04_gorev_guncelleme_PUT.png) |
| Görev silme (DELETE, 204) | ![DELETE](docs/postman-ekran-goruntuleri/05_gorev_silme_DELETE.png) |

## Klasör Yapısı

```
├── data/tasks.json              # Görev verisi (JSON dosyası)
├── docs/                        # Tanıtım dokümanı, Postman collection ve ekran görüntüleri
└── src/
    ├── server.js                # Uygulama girişi: middleware ve route bağlantıları
    ├── middlewares/logger.js    # İstek loglama (method, endpoint, zaman damgası)
    ├── routes/taskRoutes.js     # /tasks yönlendirmeleri
    ├── controllers/taskController.js  # CRUD iş mantığı ve HTTP durum kodları
    └── data/taskStore.js        # JSON dosyasını okuma/yazma
```
