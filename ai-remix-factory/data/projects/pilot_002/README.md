# pilot_002: 3 video hướng dẫn tết, búi, cột tóc (26/12/2026)

> **CEO không chọn hình thức hoạt hình (26/12).** Cần tay người thật trên manocanh, xem `SOURCE_CANDIDATES.md`.

Yêu cầu của CEO: video **hướng dẫn cách làm** (tết bím, búi, cột), không phải video khoe kiểu tóc. `pilot_001` làm sai yêu cầu này và được thay bằng bộ này.

| Video | Tết | Búi | Cột |
|---|---|---|---|
| `output/huong_dan_01.mp4` | Bím ba lọn | Búi củ tỏi | Đuôi ngựa lộn |
| `output/huong_dan_02.mp4` | Bím đuôi cá | Búi bím tóc | Đuôi ngựa bong bóng |
| `output/huong_dan_03.mp4` | Bím thừng hai lọn | Búi đôi hai bên | Đuôi ngựa giấu chun |

- Mỗi kiểu 4 bước, mỗi bước 4 giây, có chữ và mũi tên.
- Đây là **hoạt hình tự vẽ bằng mã** (`tutorial/hair.js`), không phải cảnh người thật và không trộn từ video Trung Quốc. Nhạc tự sinh.
- Chưa đăng, chưa được CEO duyệt, chưa có người làm tóc kiểm tra các bước.

Dựng lại: `node tutorial/render.mjs video 1 ra.mp4 nhac.wav`; xem nhanh các bước: `node tutorial/render.mjs sheet <thư mục>`.
