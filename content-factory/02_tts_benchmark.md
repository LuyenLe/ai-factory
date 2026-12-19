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
