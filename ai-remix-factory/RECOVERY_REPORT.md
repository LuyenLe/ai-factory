# RECOVERY REPORT: Chinese Hairstyle Remix

Ngày kiểm tra: 24/12/2026. Nơi chạy: phiên cloud, không nối với máy tính của CEO.

> **Cập nhật 26/12:** đã dựng 3 video hướng dẫn tết, búi, cột, xem `data/projects/pilot_002/README.md`.
>
> **Cuối ngày 24/12 (sai yêu cầu):** đã dựng 3 video thử từ 3 phim Public Domain, xem `data/projects/pilot_001/README.md`. Các mục 1–7 bên dưới là kết quả truy tìm trước khi dựng.

**Kết luận:** không tìm thấy dữ liệu hay kết quả chạy nào của dự án ở những nơi đã kiểm. Chưa có video đầu ra. Chưa thể dựng vì thiếu 3 video nguồn. Một số nơi chưa kiểm tra được (mục 2), nên chưa thể kết luận dự án chưa từng tồn tại.

## 1. Project location

| Vị trí | Kết quả |
|---|---|
| Repo `ai-remix-factory` | Không có trong danh sách repo của tài khoản. GitHub trả "not found, or no access": không phân biệt được chưa tạo, đã xóa hay thiếu quyền |
| `ai-remix-factory/data/projects/pilot_001` | Không thấy ở nơi nào đã kiểm |
| Branch của dự án | Không thấy |
| Thư mục này trong `ai-factory` | Mới tạo ngày 24/12 chỉ để chứa báo cáo, không phải dữ liệu cũ |

## 2. Evidence found

Từ khóa: `hairstyle`, `hair tutorial`, `remix`, `pilot_001`, `kiểu tóc` (riêng transcript tìm thêm `INGESTING`).

**Đã kiểm, không có dấu vết:**

| Nguồn | Phạm vi |
|---|---|
| `ai-factory`, `english-teacher`, `kien-tao` | Mọi nhánh và PR trên GitHub; nội dung trong lịch sử commit, lời commit, tên file |
| `personal-ai-skills`, `AI-Operating-Skills` và một repo riêng tư | Nội dung hiện tại của mọi nhánh; lời commit và tên file trong lịch sử (tối đa 1000 commit mỗi nhánh) |
| `qa-portfolio`, `Daily_affirmation` | Nội dung hiện tại của mọi nhánh. `remix` chỉ xuất hiện trong `package-lock.json` của `qa-portfolio` (thư viện npm, không liên quan) |
| Phiên cloud dựng video 19–20/12 | Các trang cuối và bản tóm tắt liệt kê mọi yêu cầu của CEO trong phiên: không có yêu cầu nào về remix hay tóc |
| Tên các phiên Claude Code từ 06/09/2026 | Không có tên nào liên quan |
| Tài liệu và trang Claude của tài khoản | Không có kết quả cho "remix" và "hair" |

**Chưa kiểm tra được:**

| Nguồn | Lý do |
|---|---|
| Lịch sử chat và bộ nhớ chat claude.ai | Xin quyền đọc hai lần, đều hết giờ chờ |
| Máy tính của CEO: thư mục, video, stash, file chưa commit | Không có thư mục nào được chia sẻ với phiên cloud |
| Toàn văn các phiên cũ | Chỉ đọc một phần; phần lớn phiên chỉ xem tên |
| ChatGPT, Google Drive, công cụ khác | Phiên này không có quyền truy cập |
| 4 repo cũ từ năm 2015 | Không kiểm |

Mô tả dự án duy nhất đang có là nội dung CEO gửi ngày 24/12/2026.

## 3. Actual execution status

| Bước | Trạng thái | Căn cứ |
|---|---|---|
| Ingest | UNKNOWN | Không thấy video nguồn. `INGESTING` chỉ có trong mô tả thiết kế |
| Analyze | UNKNOWN | Không thấy metadata hay đoạn cắt |
| Remix Planner | UNKNOWN | Không thấy kế hoạch phối |
| Render | UNKNOWN | Không thấy video đầu ra |
| QA | UNKNOWN | Không có gì để kiểm |
| Truy tìm và báo cáo | DONE | File này |

Trong các repo đã kiểm, cả năm bước đều chưa có hoạt động. Vẫn ghi UNKNOWN, không ghi NOT STARTED, vì chưa xem được máy của CEO và lịch sử chat.

## 4. Existing assets and outputs

| Hạng mục | Số lượng tìm thấy |
|---|---|
| Video nguồn | 0 / 3 |
| Kiểu tóc đã trích xuất | 0 / khoảng 12–15 |
| Video đã dựng | 0 / 3 |
| Commit liên quan trước báo cáo này | Không có |

Các file `.mp4` trong `ai-factory` (`N05-001`, `N10-002`) thuộc Content Factory, chủ đề giấc ngủ và tiếng Anh, không thuộc dự án này.

## 5. Completed vs remaining tasks

- **Đã xong:** truy tìm; thử FFmpeg 6.1.1 trên máy cloud bằng 3 clip thử tự tạo (1080x1920, cắt ghép hình và tiếng chạy được). Đây chỉ là thử công cụ, không phải sản phẩm.
- **Còn lại:** toàn bộ năm bước Ingest, Analyze, Remix Planner, Render, QA.

## 6. Blockers

1. **Thiếu 3 video nguồn.** Không có file, link hay tên video.
2. **Chưa rõ quyền sử dụng** 3 video: tự quay, được chủ video cho phép, hay có giấy phép. Cắt ghép lại không tự tạo ra quyền sử dụng.

Không phải trở ngại, chỉ cần biết: máy cloud không có GPU và chưa có thư viện nhận diện cảnh. Với khoảng 15 đoạn, có thể tìm điểm cắt bằng FFmpeg rồi xem khung hình để xác nhận.

## 7. Recommended next actions

1. CEO gửi 3 file video. Không đưa vào repo `ai-factory` vì repo này công khai.
2. CEO xác nhận quyền sử dụng của từng video.
3. Nếu từng có bản thiết kế hoặc file trên máy hay trong chat, gửi kèm để làm tiếp từ đó.

Mặc định sẽ dùng nếu CEO không nói khác (đề xuất mới, không phải thiết kế cũ):
- Khung dọc 1080x1920.
- Mỗi kiểu tóc dùng đúng một lần; mỗi video mới có 4–5 kiểu và lấy từ cả 3 nguồn.
- Bỏ nhạc gốc nếu chưa rõ quyền dùng nhạc.

## 8. Exact checkpoint for the next session

- **Yêu cầu đúng:** tay người thật tạo kiểu (tết, búi, cột) trên manocanh có tóc, theo mẫu ở đầu `SOURCE_CANDIDATES.md`. Không phải hoạt hình, không phải phim khoe kiểu tóc.
- **Trạng thái (27/12/2026):** `pilot_003` có 3 video, tay người thật, từng bước, đủ 3 nguồn mỗi video. Mới đạt một phần: 3/12 kiểu trên manocanh, hình nguồn 360p. Đang chờ CEO đánh giá. `pilot_001`, `pilot_002` đã bị loại về hình thức.
- **Nguồn, giấy phép, cách dựng lại:** `data/projects/pilot_003/README.md`.
- **Kho đã tìm, không cần tìm lại:** Pexels, OpenVideo, Wikimedia Commons, archive.org, Mixkit, Vecteezy đều không có cảnh tạo kiểu trên manocanh dùng được. VideoUFO là kho duy nhất có.
- **Muốn nét và toàn manocanh:** cần file gốc của 3 video Yến Linh Hair, hoặc tự quay.
- **Nhánh:** `claude/optimistic-mendel-p4udtb` của `ai-factory`.
