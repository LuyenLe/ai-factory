# VOICE_REVIEW_PACKAGE — Bộ nghe thử giọng (20/12/2026)

Liên kết: [Gói duyệt cho CEO](CEO_REVIEW_PACKAGE.md) · [Giao thức benchmark](TTS_BENCHMARK_PROTOCOL.md) · [Danh sách dạng máy đọc](../tts/voice_review_manifest.json) · [Nhật ký](EXECUTION_LOG.md)

**Không chọn giọng thay CEO.** Em chỉ xếp danh sách và ghi thông số. Mọi mẫu trong cùng nhóm dùng **cùng một câu**, nên so sánh được trực tiếp.

## Câu thử
- Tiếng Việt (V1–V9, T0–T6): *Sáng nào thức dậy cũng thấy lưng dưới khó chịu? Thử một thay đổi nhỏ khi ngủ: nằm nghiêng và co nhẹ đầu gối.* (câu S01 của [bộ benchmark](../tts/bench_v2/scripts.json))
- Tiếng Anh (E1–E4): *Tell means to give someone information or instructions. For example, can you tell me how to get to the bus station? She said goodbye to all her friends.* (đã xác nhận bằng nhận dạng giọng nói rằng cả 4 đọc cùng câu; libritts_r đọc 'Tell means' thành 'Tellings', ljspeech thành 'tell memes': lỗi nhỏ nghe được cần để ý)

## Engine và cấu hình
| Engine | Phiên bản / mô hình | Cấu hình | Giấy phép (đã đọc) |
|---|---|---|---|
| VieNeu | vieneu 3.8.7; bộ nhớ đệm có `pnnbao-ump/VieNeu-TTS-v3-Turbo` | chế độ mặc định, giọng preset theo tên, không chỉnh tham số | Mã nguồn Apache-2.0; **thẻ model chưa đủ chứng cứ cho thương mại** ([02](../02_tts_benchmark.md)) |
| Piper | piper-tts 1.9.2, mô hình medium | mặc định | theo từng giọng (cột bên dưới) |

## V1–V9: giọng Việt (VieNeu)
| ID | Giọng | File | WER lần này* |
|---|---|---|---|
| V1 | Trúc Ly | `tts/voices_vi/Trúc_Ly.wav` | 0.167 |
| V2 | Ngọc Huyền | `tts/voices_vi/Ngọc_Huyền.wav` | 0.000 |
| V3 | Đoan Trang | `tts/voices_vi/Đoan_Trang.wav` | 0.000 |
| V4 | Ngọc Linh | `tts/voices_vi/Ngọc_Linh.wav` | 0.208 |
| V5 | Quỳnh Anh | `tts/voices_vi/Quỳnh_Anh.wav` | 0.125 |
| V6 | Thùy Dung | `tts/voices_vi/Thùy_Dung.wav` | 0.250 |
| V7 | Hải Đăng | `tts/voices_vi/Hải_Đăng.wav` | 0.125 |
| V8 | Phạm Tuyên | `tts/voices_vi/Phạm_Tuyên.wav` | 0.125 |
| V9 | Quốc Tuấn | `tts/voices_vi/Quốc_Tuấn.wav` | 0.042 |

\*WER do Whisper-small đo **một lần**, chỉ là chỉ báo: VieNeu cho kết quả khác nhau giữa các lần chạy (cùng giọng, cùng câu từng ra 0,083 rồi 0,0). Không dùng để xếp hạng. Whisper cũng hay nhầm dấu; điểm quan trọng là **tai người**.

## E1–E4: giọng Anh (Piper)
| ID | Giọng | Mô hình | Giấy phép | File |
|---|---|---|---|---|
| E1 | ljspeech | `en_US-ljspeech-medium` | phạm vi công cộng | `tts/voices_en/en_US-ljspeech-medium.wav` |
| E2 | kristin | `en_US-kristin-medium` | phạm vi công cộng (LibriVox) | `tts/voices_en/en_US-kristin-medium.wav` |
| E3 | alba | `en_GB-alba-medium` | CC BY 4.0 (phải ghi nguồn) | `tts/voices_en/en_GB-alba-medium.wav` |
| E4 | libritts_r | `en_US-libritts_r-medium` | CC BY 4.0 (phải ghi nguồn) | `tts/voices_en/en_US-libritts_r-medium.wav` |

Đã **loại** (giấy phép): Lessac (chỉ nghiên cứu), hfc_female/hfc_male/ryan (CC BY-NC-SA).

## T0–T6: biến thể của Trúc Ly (V1), cùng câu tiếng Việt
| ID | Biến thể | Cách làm | File |
|---|---|---|---|
| T0 | Gốc (= V1) | không chỉnh | `tts/variants/t0.mp3` |
| T1 | Chậm hơn | ffmpeg atempo=0,9 | `tts/variants/t1.mp3` |
| T2 | Nhanh hơn | ffmpeg atempo=1,12 | `tts/variants/t2.mp3` |
| T3 | Trầm hơn | rubberband hạ 2 nửa cung | `tts/variants/t3.mp3` |
| T4 | Cao hơn | rubberband nâng 2 nửa cung | `tts/variants/t4.mp3` |
| T5 | Ấm hơn | ffmpeg equalizer: tăng 150 Hz +4 dB, giảm 4,5 kHz −5 dB (theo lịch sử lệnh) | `tts/variants/t5.mp3` |
| T6 | Kể chuyện | hơi trầm, chậm, ấm (atempo 0,92 + equalizer 150 Hz +3; chi tiết trong lịch sử lệnh, không lưu thành script) | `tts/variants/t6.mp3` |

Đây là xử lý âm thanh bằng ffmpeg trên giọng có sẵn, không nhân bản giọng ai. T6 không có script lưu lại; nếu CEO chọn T6, em sẽ viết lại thành lệnh có tên rồi kiểm.

## Số lượng
9 giọng Việt + 4 giọng Anh + 7 biến thể = **20 tệp** (T0 giống V1 nên có **19 mẫu khác nhau**). Yêu cầu nhắc "18 mẫu": em không tìm được cách đếm ra đúng 18; xin CEO cho biết nếu có mẫu nào cần thêm hoặc bớt. Các mẫu ghép Việt+Anh (A–E) là bộ cũ dùng nội dung khác, không nằm trong danh sách này.

## Cách nghe để chấm (gợi ý, CEO tự quyết)
Với mỗi giọng: (1) nghe hết một lần không nhìn chữ, (2) đánh dấu từ nào nghe sai/lạ, (3) cho điểm 1–5: dễ nghe, tự nhiên, phù hợp ngách (N10 cần rõ, N05 cần ấm). Mẫu phiếu: xem [giao thức](TTS_BENCHMARK_PROTOCOL.md).

## Thêm iVoice sau này
Khi CEO nói rõ tên, đường dẫn, điều khoản miễn phí/thương mại và cách gọi (API hay tải về): thêm `tts/ivoice_adapter.py` có hàm `synth(text, path)`, rồi chạy `python3 tts/bench_v2.py OUT --engines vieneu,piper,mixed,ivoice`. Bộ 16 câu dùng chung đã sẵn sàng; hiện adapter báo SKIPPED, không giả định gì về iVoice. Không nhân bản giọng người thật nếu không có văn bản cho phép.
