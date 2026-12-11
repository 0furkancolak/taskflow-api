# TaskFlow: Proje Tanıtım Dokümanı

**Hazırlayan:** Furkan Çolak · Software Persona Mesleki Gelişim Programı, 20. Dönem
**Eğitim:** Backend Geliştirme (Node.js ile Backend Programlama)

## 1. Projenin Amacı

TaskFlow, bir yazılım ekibinin görevlerini takip edebilmesi için geliştirilmiş bir REST API'dir. Proje; Node.js çalışma ortamı, Express.js ile sunucu geliştirme, routing, middleware ve CRUD işlemleri konularının uygulamalı olarak gösterilmesini amaçlar.

## 2. Senaryo

Bir yazılım şirketi, ekip içindeki görevleri ve bu görevlerden kimin sorumlu olduğunu tek bir yerden takip etmek istiyor. TaskFlow ile:

- yeni görev oluşturulur,
- görev bir çalışana atanır (`assignee`),
- görevin durumu (`status`) ve önceliği (`priority`) takip edilir,
- görevler listelenir, tek tek görüntülenir, güncellenir ve silinir.

Sistem tamamen REST API mantığıyla çalışır; istemci olarak Postman kullanılmıştır.

## 3. Sistem Mimarisi

```
İstek → express.json() → logger → /tasks router → controller → taskStore → data/tasks.json
```

- **Routing (`src/routes`)**: Hangi URL ve HTTP method'unun hangi fonksiyona gideceğini belirler.
- **Controller (`src/controllers`)**: CRUD mantığını çalıştırır ve doğru HTTP durum kodunu döner.
- **Veri katmanı (`src/data/taskStore.js`)**: Görevleri `data/tasks.json` dosyasından okur ve dosyaya yazar.
- **Logger middleware (`src/middlewares`)**: Her isteğin method'unu, endpoint'ini ve zaman damgasını konsola yazar.

Örnek log çıktısı:

```
[2026-12-07T18:28:38.337Z] POST /tasks
[2026-12-07T18:28:38.346Z] GET /tasks
```

## 4. Veri Modeli

| Alan          | Tip    | Açıklama                                         |
|---------------|--------|--------------------------------------------------|
| `id`          | number | Otomatik verilen benzersiz numara                 |
| `title`       | string | Görev başlığı                                    |
| `description` | string | Görev açıklaması                                 |
| `status`      | string | Durum: `todo`, `in-progress`, `done` (varsayılan `todo`) |
| `priority`    | string | Öncelik: `low`, `medium`, `high` (varsayılan `medium`) |
| `assignee`    | string | Görevin atandığı çalışan                          |
| `createdAt`   | string | Oluşturulma zamanı (ISO 8601)                     |

Örnek görev:

```json
{
  "id": 2,
  "title": "Kullanıcı API uç noktaları",
  "description": "Kullanıcı kayıt ve listeleme endpoint'lerini geliştir.",
  "status": "in-progress",
  "priority": "high",
  "assignee": "musa",
  "createdAt": "2026-12-02T10:30:00.000Z"
}
```

## 5. Endpoint Listesi

| # | İşlem            | Method | Endpoint     | Başarılı | Hata |
|---|------------------|--------|--------------|----------|------|
| 1 | Görev ekleme     | POST   | `/tasks`     | 201 Created | - |
| 2 | Görev listeleme  | GET    | `/tasks`     | 200 OK   | - |
| 3 | Görev detayı     | GET    | `/tasks/:id` | 200 OK   | 404 Not Found |
| 4 | Görev güncelleme | PUT    | `/tasks/:id` | 200 OK   | 404 Not Found |
| 5 | Görev silme      | DELETE | `/tasks/:id` | 204 No Content | 404 Not Found |

Güncellemede yalnızca `title`, `description`, `status`, `priority` ve `assignee` değiştirilebilir; `id` ve `createdAt` korunur.

## 6. Test

Beş CRUD işlemi Postman ile test edilmiştir. İstekler `docs/TaskFlow.postman_collection.json` dosyasında, ekran görüntüleri `docs/postman-ekran-goruntuleri/` klasöründedir.

## 7. Kapsam Notu

Yönergede isteğe bağlı olarak belirtilen filtreleme, arama, sayfalama, validation middleware ve raporlama servisleri bu teslimin kapsamına alınmamıştır.
