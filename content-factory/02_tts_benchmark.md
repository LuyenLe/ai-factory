# 02 — Benchmark TTS tiếng Việt

Máy thử: container Linux, 4 vCPU, 15 GB RAM, **không GPU**. Python 3.13. 8 câu thử thống nhất (`tts/sentences.txt`: số, ngày, %, tiền, từ tiếng Anh viết tắt, dấu câu). Mẫu âm thanh: `tts/samples/`. Mã: `tts/bench.py`, `tts/vn.py`. Ngày chạy: 19/12/2026. Mỗi câu chạy **một lần** (chưa đo phương sai).

## Kết quả chạy thật (CPU)
| Engine | Phiên bản | Chạy được? | Tổng sinh / tổng audio | RTF | Ghi chú |
|---|---|---|---|---|---|
| Piper, giọng `vi_VN-vais1000-medium` | piper-tts 1.9.2 | Có | 1,36 s / 39,84 s | **0,034** | Nạp 0,41 s. Nhanh nhất. Âm thanh 22,05 kHz (đã đo) |
| VieNeu-TTS v3 Turbo (ONNX, CPU) | vieneu 3.8.7 | Có | 28,78 s / 39,20 s | **0,73** | Nạp ~3 s sau khi đã tải model (~581 MB). 48 kHz (đã đo). Gồm khởi động lần đầu; README tự ghi RTF CPU 0,55–0,62 (máy khác) |
| Edge-TTS, `vi-VN-HoaiMyNeural` | edge-tts 7.4.2 | Có | 45,03 s / 49,27 s | 0,91 | **Gồm độ trễ mạng**, không phải tốc độ sinh. Dịch vụ cloud, không chạy local; mp3 24 kHz (đã đo) |
| viXTTS | — | **Không chạy** | — | — | README yêu cầu GPU NVIDIA ≥ 4 GB VRAM; máy này không có GPU |
| F5-TTS-Vietnamese | — | **Không chạy** | — | — | Cần GPU thực tế; chưa thử CPU (chưa có lý do tin sẽ dùng được) |

RTF = thời gian sinh / thời lượng audio (<1 nhanh hơn thời gian thực). Đây là số đo của **máy này**, không so được trực tiếp với số trong README các dự án.

## Giấy phép và điều kiện (đọc từ repo/README đã clone, ngày 19/12/2026)
| Engine | Mã nguồn | Model/giọng | Rủi ro thương mại |
|---|---|---|---|
| Piper (OHF-Voice/piper1-gpl) | **GPL-3.0** (COPYING). Bản cũ rhasspy/piper: MIT | Giọng `vi_VN-vais1000-medium`: **CC BY 4.0** (docs/COMMERCIAL_USE.md) → dùng thương mại được, phải ghi nguồn | GPL-3.0 ràng buộc nếu phân phối phần mềm; dùng nội bộ sinh audio ít vướng. Giọng `25hours_single`, `vivos` không có trong bảng thương mại tôi đọc: UNKNOWN |
| VieNeu-TTS | Apache-2.0 (LICENSE). README ghi giấy phép Apache 2.0 | Model v3 Turbo trên Hugging Face: thẻ model **chưa mở**, UNVERIFIED. README: v4 là bản độc quyền qua API trả phí (không dùng) | Chưa đủ chứng cứ cho thương mại; cần mở thẻ model |
| Edge-TTS | LGPL-3.0 (+MIT cho một tệp) | Gọi dịch vụ đọc của Microsoft Edge qua API không chính thức | **Điều khoản sử dụng cho nội dung thương mại: UNKNOWN** (chưa đọc điều khoản Microsoft). Phụ thuộc cloud, có thể bị chặn bất cứ lúc nào |
| F5-TTS-Vietnamese | MIT | README F5-TTS gốc: model pretrain **CC-BY-NC** (do dữ liệu Emilia). Bản fine-tune tiếng Việt: giấy phép chưa xác minh | Có thể **cấm thương mại** |
| viXTTS | repo demo MPL-2.0 | Fine-tune từ XTTS-v2; giấy phép model gốc chưa mở trong phiên này: UNVERIFIED | Cần kiểm trước khi dùng |

## Chất lượng giọng đọc
**Chưa đánh giá được.** Tôi không nghe được audio; chưa có điểm MOS, chưa có ASR hai chiều. Điều cần CEO (hoặc một người nghe tiếng Việt) làm: nghe 8 câu × 3 engine trong `tts/samples/` (`piper_N.wav`, `vieneu_N.wav`, `edge_N.mp3`), chấm 1–5 cho: tự nhiên, ngắt nghỉ, đọc đúng số/ngày/%, đọc đúng từ viết tắt (câu 7). Việc kiểm chứng ngược bằng ASR là bước tự động hóa tiếp theo.

## Chi phí
Piper, VieNeu: 0 đồng bản quyền phần mềm, chạy CPU. Edge-TTS: miễn phí khi dùng nhưng điều khoản UNKNOWN. Không dùng VieNeu v4 API (trả phí) khi chưa có phê duyệt.

## Đề xuất (PROPOSAL, CEO quyết)
- **Chính (ứng viên):** VieNeu-TTS v3 Turbo nếu nghe đạt và thẻ model cho phép thương mại; chạy được trên CPU với RTF 0,73 trên máy này (đủ cho vài video/ngày).
- **Dự phòng:** Piper `vais1000` (nhanh gấp ~20 lần, CC BY 4.0, ghi nguồn). Chất lượng so với VieNeu: chờ nghe thử.
- **Không dùng làm chính:** Edge-TTS (cloud, điều khoản chưa rõ). F5-TTS-Vietnamese, viXTTS: loại cho đến khi có GPU và giấy phép rõ.
- Môi trường: đã mở thêm host `huggingface.co` và CDN, `speech.platform.bing.com` cho môi trường Default của anh/chị theo thẻ phê duyệt; có thể thu hồi trong cài đặt.
- Gotcha đã gặp: `tokenizers 1.0.0` làm vieneu lỗi; cần ghim `tokenizers<0.23`. Cần `HF_HUB_DISABLE_XET=1` vì host Xet bị chặn.

---
## Cập nhật 20/12/2026 — hoàn thiện benchmark

### Vòng kiểm ASR ngược (khách quan, không thay thế tai người)
Sinh giọng cho 8 câu thử → nhận dạng bằng faster-whisper (CPU, int8, ép ngôn ngữ `vi`) → tỉ lệ lỗi từ (WER) so với văn bản gốc sau khi bỏ dấu câu và chữ hoa. Mỗi câu một mẫu, không có phương sai.
| Engine | WER small | WER medium | Câu khó |
|---|---|---|---|
| Piper vais1000 | 0,199 | 0,128 | Câu 7 (Wi-Fi, USB, AI) bị đọc sai: WER câu 7 = 0,42 ở cả hai mô hình ASR; câu 3 (số tiền, ngày) lỗi nặng ở Whisper small (0,36), không lỗi ở medium |
| VieNeu v3 Turbo | 0,087 | **0,057** | Đọc đúng "Wi-Fi, USB và AI", "20 tháng 12 năm 2026" |
| Edge-TTS | 0,080 | **0,057** | Tương đương VieNeu |
Giới hạn: ASR có lỗi riêng; 8 câu là mẫu nhỏ; WER thấp không chứng minh giọng nghe tự nhiên. Tệp: `tts/asr_*.json` (nếu cần tái lập: `tts/asr.py`).

### Giấy phép (đã mở thẻ model, 20/12/2026)
- VieNeu-TTS v3 Turbo (Hugging Face `pnnbao-ump/VieNeu-TTS-v3-Turbo`): thẻ model ghi **apache-2.0**. Codec MOSS-Audio-Tokenizer-Nano: **apache-2.0**. Mã nguồn Apache-2.0. → Cho phép dùng thương mại theo giấy phép Apache-2.0 (giữ thông báo bản quyền). Dữ liệu huấn luyện (`VieNeu-TTS-10k-ENVI`) chưa mở: UNVERIFIED về quyền với giọng cụ thể; **giọng preset và giọng nhân bản của người thật cần quyền riêng**. Bản v4 là độc quyền, qua API trả phí: không dùng.
- Piper `vi_VN-vais1000-medium`: CC BY 4.0 (ghi nguồn). Mã Piper mới: GPL-3.0.
- Edge-TTS: điều khoản Microsoft cho dịch vụ này **chưa đọc**; phụ thuộc dịch vụ cloud → chỉ dùng thử/ dự phòng ngắn hạn, không làm nền móng.

### Chưa chạy được và lý do
viXTTS (README: GPU NVIDIA ≥ 4 GB VRAM) và F5-TTS-Vietnamese (cần GPU; model gốc F5-TTS là CC-BY-NC) không chạy được trên máy CPU này. Quyết định: **không đưa vào quyết định chọn engine** cho đến khi có GPU và giấy phép rõ. Đây là giới hạn của benchmark, không phải kết luận chúng kém.

### Quyết định kỹ thuật (PROPOSAL, CEO duyệt)
- **Engine chính: VieNeu-TTS v3 Turbo** (CPU, ONNX): WER thấp nhất cùng Edge, chạy local, Apache-2.0, đọc đúng số/ngày/viết tắt, hỗ trợ trộn Anh-Việt. Nhược: RTF 0,73 trên máy này (video 22 s mất ~38 s với dựng), cần nghe thử giọng. Tài nguyên: ~581 MB model, vài GB RAM, không GPU.
- **Dự phòng: Piper `vais1000`** (RTF 0,034, CC BY 4.0). Chỉ dùng cho nội dung không có số/viết tắt, hoặc khi cần nhanh; cần chuẩn hóa văn bản trước (viết số/ngày thành chữ).
- **Edge-TTS:** không dùng thương mại cho đến khi đọc điều khoản.
- **Tích hợp pipeline:** `tools/render_reel.py --engine vieneu|piper` đã chạy thật với 2 video. Cần `HF_HUB_DISABLE_XET=1` nếu host Xet bị chặn và ghim `tokenizers<0.23`.
- **TTS không chặn Text Post và Album:** hai định dạng này không dùng TTS; chỉ cần `tools/render_album.py` (chạy không cần mạng, không cần model).
