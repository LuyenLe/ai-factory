# pilot_003: 3 video hướng dẫn, tay người thật tạo kiểu (27/12/2026)

**Bản nháp để CEO đánh giá. Chưa đăng.** Mỗi video 4 kiểu, có đủ cả 3 nguồn, hiện chữ từng bước.

| Video | Kiểu tóc theo thứ tự (đậm = trên manocanh) |
|---|---|
| `remix_01` | **Búi xoắn thấp**, Tết bím rồi búi, Búi kẹp càng cua, Cột thấp gập thành búi |
| `remix_02` | **Búi rối sau đầu**, Cột thấp thắt lật, Búi xoắn dọc kiểu Pháp, Tết đỉnh đầu cột cao |
| `remix_03` | **Đuôi ngựa hai tầng**, Búi thấp nhanh, Búi thấp cài hoa, Đuôi ngựa nối tầng |

## Nguồn

Lấy từ bộ dữ liệu [VideoUFO](https://huggingface.co/datasets/WenhaoWang/VideoUFO), gồm video YouTube mà người đăng chọn giấy phép CC BY.

| Nguồn | Video | Trang YouTube ghi CC BY |
|---|---|---|
| Brad Mondo | `Sj5nEwVkAgI`, `sk_0KlJaD6c` | Có; `sk_0KlJaD6c` chưa mở được trang |
| PONY-O (kênh chính thức của hãng) | `AAySBouzJ_A`, `QCZ030yugww`, `7OaZcYgwF_o`, `1qQCsfFHbRI` | Có với 2 video đầu; 2 video sau chưa mở được trang |
| Shalini Mandal | `KnH8bEsdAh0`, `-lpYtLQgnLw` | Có; `-lpYtLQgnLw` chưa mở được trang |

**Phải xử lý trước khi đăng:** clip PONY-O có dòng chữ nhỏ "All rights reserved" trong hình, trái với nhãn CC BY trên trang, nên cần hỏi lại hãng. Bốn video "chưa mở được trang" mới chỉ dựa vào bộ dữ liệu.

## Hạn chế

- Clip gốc trong kho chỉ 360p, có clip 202x360, nên hình phóng lên 1080x1920 bị mềm dù đã lọc vỡ ô.
- 3 trong 12 kiểu làm trên manocanh, 9 kiểu làm trên tóc người thật.
- Đã loại các clip đăng lại của người khác, kể cả clip búi trên manocanh rất đúng mẫu nhưng có dấu Kuaishou.

## Dựng lại

```bash
python3 tools/videoufo.py data/projects/pilot_003/clips.json data/projects/pilot_003/source
```

```bash
python3 tools/remix.py render data/projects/pilot_003/plan.json data/projects/pilot_003/source data/projects/pilot_003/output
```

```bash
python3 tools/remix.py qa data/projects/pilot_003/plan.json data/projects/pilot_003/output
```

File nguồn và video thành phẩm không lưu trong repo (repo công khai).
