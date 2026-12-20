# TTS_BENCHMARK_PROTOCOL — Giao thức so sánh giọng đọc (VieNeu, Piper, Edge-TTS, viXTTS, F5-TTS-Vietnamese, iVoice)

Liên kết: [Báo cáo tổng](CONTENT_INTELLIGENCE_REPORT.md) · [Cải tiến dây chuyền](CONTENT_FACTORY_IMPROVEMENT_PLAN.md) · [`../02_tts_benchmark.md`](../02_tts_benchmark.md) (kết quả vòng 1) · [Nền tảng/nhãn AI](PLATFORM_ADAPTATION_MATRIX.md)

**Không đổi engine mặc định (VieNeu v3 Turbo) khi chưa có kết quả benchmark đủ tin cậy theo giao thức này.** Hiện không engine nào bị thay.

## 1. Trạng thái các engine
| Engine | Trạng thái | Ghi chú |
|---|---|---|
| VieNeu v3 Turbo (mặc định, giọng preset; CEO nhận xét Trúc Ly "tự nhiên") | đã chạy | CPU, giấy phép Apache-2.0 (model card/codec; xem `02`); đọc từ tiếng Anh theo âm Việt (CEO xác nhận 20/12) |
| Piper (vi_VN-vais1000; CC BY 4.0 voice, mã GPL-3.0) | đã chạy | nhanh, kém ở viết tắt/ tên tiếng Anh |
| Piper giọng Anh (ljspeech, thẻ ghi public domain) | đã chạy | dùng cho đoạn `[[...]]` ở chế độ "mixed" |
| Edge-TTS | đã chạy vòng 1 | dịch vụ không chính thức; **điều khoản chưa đọc** → không dùng cho sản phẩm thật; opt-in trong harness |
| viXTTS, F5-TTS-Vietnamese | chưa chạy (cần GPU) | F5: trọng số CC-BY-NC (cấm thương mại, theo `02`) |
| **iVoice** | **UNKNOWN. Chưa xác minh được** | xem mục 5 |
| VietTTS (mã nguồn mở, phát hiện khi tìm kiếm) | chưa chạy | mô tả có máy chủ tương thích định dạng OpenAI và nhân bản giọng từ tệp âm thanh ([PyPI](https://pypi.org/project/viet-tts/), [Hugging Face](https://huggingface.co/dangvansam/viet-tts)); **giấy phép chưa đọc**, chưa biết có chạy tốt trên CPU. Đề xuất thêm vào danh sách thử |

## 2. Bộ kịch bản chung (`tts/bench_v2/scripts.json`, 16 câu)
Không sửa sau lần chạy đầu (nếu cần, tạo v3). Chế độ tiếng Anh xen Việt đánh dấu `[[...]]`; engine không đổi ngôn ngữ được thì đọc nguyên văn bỏ dấu.
| Hạng mục | Câu | Điều kiểm |
|---|---|---|
| Tiếng Việt tự nhiên | S01, S02 | tự nhiên, nhịp |
| Tiếng Anh xen tiếng Việt | S03, S04 | phát âm tiếng Anh đúng; chuyển ngôn ngữ mượt |
| Tên riêng | S05 | tên người, địa danh |
| Chữ viết tắt/ đơn vị | S06 | W, V, L, kg, Wi-Fi, USB, WHO |
| Số và ngày tháng | S07, S08 | số tiền, ngày, phần trăm, phiên bản |
| Cảm xúc | S09 (hào hứng), S10 (bình tĩnh) | khác biệt cảm xúc |
| Ngắt nghỉ | S11 | dấu phẩy |
| Ngữ điệu hỏi | S12 | câu hỏi |
| Độ ổn định (dài) | S13, S14 | không trôi giọng, không bỏ chữ |
| Đồng bộ audio/video | S15 | thời lượng đo được cho từng câu |
| Tốc độ | S16 | tốc độ đọc; điều chỉnh tốc độ (nếu engine có) |

## 3. Cách đo
**Tự động** (`tts/bench_v2.py`, chạy được ngay): thời lượng âm thanh, thời gian tạo, RTF (thời gian tạo / thời lượng; ≤1 nghĩa là nhanh hơn thời gian thực), tốc độ nói (từ/giây), WER vòng ASR (faster-whisper small, chỉ câu tiếng Việt thuần; **không dùng cho câu có tiếng Anh**), kiểm tra tệp tạo thành công.
**Phải nghe (không thay thế được bằng máy):** tự nhiên, cảm xúc, ngắt nghỉ, phát âm tiếng Anh, lỗi tên riêng/ số. ASR chỉ báo lỗi từ, không báo "nghe tự nhiên".
**Phiếu chấm nghe (1–5), nghe mù (xáo trộn tên engine), tối thiểu 1 người nghe là CEO, nên 3 người; ghi người chấm:**
| Tiêu chí | 1 | 5 |
|---|---|---|
| Tự nhiên | máy móc | gần giọng người |
| Phát âm Việt (tên, số, viết tắt) | sai nhiều | đúng |
| Phát âm Anh (khi xen) | đọc theo âm Việt | rõ, dễ hiểu |
| Cảm xúc/ ngữ điệu | phẳng | phù hợp câu |
| Ngắt nghỉ | sai chỗ | tự nhiên |
| Ổn định (câu dài) | méo, bỏ chữ | ổn định |
| Mỏi tai | khó nghe lâu | nghe 60s thoải mái |
**Đo thêm cho tích hợp:** đồng bộ audio/video = độ lệch giữa thời lượng âm thanh và thời lượng cảnh (công cụ dựng đã khớp theo âm thanh, nên độ lệch bằng 0 theo thiết kế; kiểm bằng `render_log.json`); chi phí = giá/ hạn mức/ thời gian xử lý; tài nguyên = CPU/RAM/GPU.

## 4. Kết quả đường cơ sở đã chạy ngày 20/12/2026 (một lượt, ASR small; `tts/bench_v2/results_baseline_2026-12-20.json`)
| Engine/chế độ | WER trung bình (14 câu không có tiếng Anh) | RTF trung bình |
|---|---|---|
| VieNeu (Trúc Ly) | 0,136 | 0,72 |
| Piper vi | 0,197 | 0,04 |
| Mixed (VieNeu Trúc Ly + Piper Anh) | 0,122 | 0,69 |
**Đọc kết quả thận trọng:** (a) **đây là một lượt, VieNeu sinh âm thanh khác nhau mỗi lần**: cùng giọng và cùng câu S01 cho WER 0,083 ở chế độ VieNeu và 0,0 ở chế độ Mixed, nên chênh lệch nhỏ giữa các engine **không** có ý nghĩa; cần lặp ≥3 lần mỗi câu trước khi so. (b) Mọi engine đều yếu nhất ở **viết tắt/ đơn vị (S06, WER 0,46–0,54)** và một phần ở **số/ tiền (S07, 0,26–0,39)**: nên **chuẩn hóa văn bản trước khi đọc** (viết "oát", "lít"…; xem bài học trong `knowledge/lessons.md`). (c) S15 (câu "Cảnh một…") có WER cao ở cả hai engine vì ASR hiểu nhầm câu rất ngắn: nhiễu của chính ASR. (d) Câu tiếng Anh (S03, S04) **chưa chấm**: cần nghe; theo nhận xét của CEO ngày 20/12, VieNeu đọc từ tiếng Anh theo âm Việt, và cách tách giọng (mixed) cải thiện rõ (CEO chọn mẫu A).
Bằng chứng này **không đủ** để đổi hay giữ engine ngoài kết luận đã có ở `02`.

## 5. iVoice: không mặc định đã sẵn sàng
- Thông tin CEO cung cấp: dự kiến dùng miễn phí, có lồng tiếng Việt, tạo giọng theo mẫu. **Tôi không xác minh được**: tìm kiếm công khai "iVoice Vietnamese text to speech API" (20/12/2026) **không ra sản phẩm tên iVoice**; chỉ ra VietTTS, Murf, Soniox, Smallest.ai, Zalo TTS... Có thể tên khác hoặc sản phẩm chưa có trang công khai.
- Cần từ CEO (một lần): tên chính thức và đường dẫn; gói miễn phí (giới hạn ký tự/ngày, watermark, thời hạn); điều khoản **sử dụng thương mại** và quyền với âm thanh tạo ra; cách dùng (API hay giao diện web; không API thì không đưa vào dây chuyền tự động được); tài liệu về "giọng theo mẫu".
- Khi có: viết `tts/ivoice_adapter.py` với hàm `synth(text, path)`; chạy lại bộ 16 câu bằng `bench_v2.py --engines vieneu,mixed,ivoice`; chấm nghe mù; điền bảng quyết định dưới. Không có adapter thì harness ghi `SKIPPED`, **không suy diễn**.
- **Giọng theo mẫu (clone):** chỉ dùng mẫu giọng của **chính CEO hoặc người đã đồng ý bằng văn bản** cho mục đích này; lưu bằng chứng đồng ý; không dùng giọng người khác/ người nổi tiếng/ trích từ video. Nền tảng có chính sách riêng về giọng giống người thật ([PLATFORM_ADAPTATION_MATRIX](PLATFORM_ADAPTATION_MATRIX.md)).

## 6. Bảng quyết định (điền khi có dữ liệu; **CEO quyết định cuối**)
| Điều kiện để một engine thay mặc định | Ngưỡng (GIẢ ĐỊNH, CEO sửa được) |
|---|---|
| Giấy phép cho sử dụng thương mại đã đọc xong | bắt buộc |
| Chi phí | 0 đồng, hoặc CEO duyệt bằng văn bản |
| Chạy trong dây chuyền (API/ dòng lệnh, không thao tác tay mỗi bài) | bắt buộc |
| Điểm nghe mù trung bình | ≥ mặc định + 0,5 và không hạng mục nào thấp hơn mặc định quá 0,5 |
| Lỗi số/ tên/ viết tắt | không tệ hơn mặc định |
| Ổn định câu dài, lặp 3 lần | không méo/ bỏ chữ |
| Mẫu giọng | có đồng ý bằng văn bản |
Lý do chọn các ngưỡng: không có chuẩn ngành đã nguồn cho "đủ tốt để thay"; chọn mức nhỏ nhưng có ý nghĩa trên thang 1–5 và ghi rõ để người duyệt có thể đổi.
