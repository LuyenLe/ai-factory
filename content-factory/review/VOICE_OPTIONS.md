# Phương án giọng đọc (kiểm giấy phép 23/12/2026)

**Chất lượng âm thanh:** chưa có chấm điểm bằng tai cho 20 mẫu. Claude không nghe được. Repo chỉ ghi một nhận xét ngắn của CEO (Trúc Ly "tự nhiên", chọn mẫu ghép A) trong `intelligence/TTS_BENCHMARK_PROTOCOL.md`, không phải bảng chấm. Số WER do máy nghe không nói được giọng hay hay dở.

Đây không phải tư vấn pháp lý.

## Giấy phép theo engine

| Giọng | Dùng trong video kiếm tiền? | Căn cứ (trang gốc) | Còn chưa biết |
|---|---|---|---|
| VieNeu v3 Turbo, giọng preset (V1-V9, T0-T6) | **Được**, theo thẻ model | [Thẻ model](https://huggingface.co/pnnbao-ump/VieNeu-TTS-v3-Turbo): Apache-2.0 gồm cả giọng preset; âm thanh từ preset "may be used in commercial and monetized content", "no additional license or fee"; người nói đã đồng ý. [Codec](https://huggingface.co/OpenMOSS-Team/MOSS-Audio-Tokenizer-Nano): apache-2.0 | Lời đồng ý là do tác giả tự khai, không xem được bằng chứng; dữ liệu huấn luyện bị khóa; [GitHub](https://github.com/pnnbao97/VieNeu-TTS) nhắc tới "watermarking" nhưng không nói rõ âm thanh có bị đóng dấu không; bản 3.8.7 đã chạy có khớp thẻ model hiện tại không |
| Piper `ljspeech` (E1) | **Được** | [Thẻ giọng](https://huggingface.co/rhasspy/piper-voices/raw/main/en/en_US/ljspeech/medium/MODEL_CARD): public domain, huấn luyện từ đầu; [bảng thương mại Piper](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md) | Trang gốc bộ dữ liệu LJ Speech không mở được |
| Piper `kristin` (E2) | **Được** | [Thẻ giọng](https://huggingface.co/rhasspy/piper-voices/raw/main/en/en_US/kristin/medium/MODEL_CARD): public domain (LibriVox), từ đầu; có trong bảng thương mại | — |
| Piper `alba` (E3) | **Được, phải ghi nguồn** | [Thẻ giọng](https://huggingface.co/rhasspy/piper-voices/raw/main/en/en_GB/alba/medium/MODEL_CARD): CC BY 4.0, tinh chỉnh từ `hifi_tts_92` (CC BY 4.0, cũng phải ghi nguồn) | Giọng này được huấn luyện lại ngày 9/11 ([lịch sử](https://huggingface.co/rhasspy/piper-voices/commits/main/en/en_GB/alba/medium)); mẫu trong repo không ghi phiên bản tệp đã tải |
| Piper `libritts_r` (E4) | **Không dùng** | Bảng thương mại Piper xếp vào "Not on this list" vì tinh chỉnh từ `lessac`; [giấy phép Piper](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md): dữ liệu Lessac chỉ cho nghiên cứu | — |

**Sai lệch cần sửa:** `VOICE_REVIEW_PACKAGE.md` và `VOICE_SUMMARY_TABLE.md` ghi `libritts_r` là CC BY 4.0 dùng được. Cần loại E4.

Mã Piper là GPL-3.0; dự án Piper không cấp quyền gì thêm cho âm thanh, quyền đến từ dữ liệu của từng giọng. Việc mô hình có là tác phẩm phái sinh hay không Piper nói còn bỏ ngỏ.

Edge-TTS không nằm trong 20 mẫu; điều khoản thương mại vẫn chưa đọc.

## 3 phương án

| | Việt | Anh | Được | Mất |
|---|---|---|---|---|
| **A (đề nghị)** | VieNeu, một giọng preset do CEO nghe chọn (ứng viên đầu: V1 Trúc Ly) | Piper `ljspeech` | Giấy phép rõ nhất; không bắt buộc ghi nguồn cho giọng Anh; cách ghép này đã chạy trong N10-002 | VieNeu cho kết quả khác nhau mỗi lần chạy nên phải nghe từng bản dựng; chậm hơn Piper nhiều |
| B | VieNeu (V2 Ngọc Huyền hoặc V3 Đoan Trang) | Piper `kristin` | Cũng public domain; một lựa chọn giọng Mỹ khác | Như trên; chưa dựng video nào với cặp này |
| C (dự phòng) | Piper `vais1000` (mẫu `tts/samples/piper_*.wav`, ngoài 20 mẫu) | Piper `alba` hoặc `ljspeech` | Rất nhanh, chạy lại ổn định hơn | Phải ghi nguồn (CC BY 4.0, gồm cả Hi-Fi TTS); máy nghe lại thấy sai nhiều hơn ở viết tắt |

**Đề nghị: A.** Dùng kèm:
1. Ghi rõ tên giọng khi dựng (`--voice`). Hai video hiện tại dùng giọng mặc định và log không ghi tên; thẻ model hiện ghi mặc định là "Minh Quân", không xác nhận được với bản 3.8.7.
2. Người duyệt nghe đúng tệp mp4 sẽ đăng.
3. Lưu thẻ model và thẻ giọng tại thời điểm dùng.
4. Chính sách gắn nhãn giọng AI của từng nền tảng: chưa kiểm.

**Cách chọn nhanh (khoảng 5 phút):** nghe V1, V2, V3 rồi E1, E2; chấm 1-5 cho "rõ" và "tự nhiên".
