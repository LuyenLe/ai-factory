# SOURCE_ACCESS_REQUEST — Đề nghị mở quyền truy cập nguồn (chờ CEO duyệt, 20/12/2026)

**Chưa thay đổi gì ở danh sách cho phép (allowlist).** Em chỉ gọi lệnh đổi sau khi CEO trả lời duyệt từng trang.

## A. Từ khóa Google và YouTube (CEO đã đồng ý nguyên tắc)
| # | Tên | Domain | Mục đích | Phạm vi quyền | Dữ liệu cho biết điều gì |
|---|---|---|---|---|---|
| 1 | Google/YouTube Search suggestions | `suggestqueries.google.com` | Lấy gợi ý tự động (autocomplete) cho Google web (`client=firefox`) và YouTube (`ds=yt`) với `gl=vn&hl=vi` | Chỉ HTTPS GET, trả JSON công khai, không đăng nhập; 13 tiền tố × 2 nguồn ≈ 26 yêu cầu, cách nhau 3 giây | Cách công cụ gợi ý hoàn thành một cụm từ. **Không phải lượt tìm kiếm, không phải xu hướng** |
| 2 | Google Trends | `trends.google.com` | So sánh mức quan tâm tương đối theo thời gian, khu vực Việt Nam | Chỉ HTTPS GET công khai, không đăng nhập. Google Trends **không có API chính thức**; nếu trang trả 429, trang đồng ý cookie hay CAPTCHA thì em **dừng và ghi lại, không vượt** | Chỉ số tương đối 0–100 trong từng truy vấn (không phải lượt tìm tuyệt đối), nếu truy cập được |
| 3 (tùy chọn, em khuyên **không** mở) | Trang kết quả tìm kiếm YouTube | `www.youtube.com` | Xem tiêu đề, kênh và thứ hạng video công khai cho một từ khóa | HTTPS GET trang công khai; điều khoản YouTube hạn chế thu thập tự động, trang hay bật tường đồng ý/chống bot | Chỉ là thứ tự hiển thị, không có lượt xem đáng tin |

Ghi mỗi lần thu: quốc gia VN, ngôn ngữ vi, thời điểm UTC, địa chỉ nguồn, tên công cụ (`tools/keyword_collect.py`, đã kiểm thử phần đọc kết quả). **Ba loại dữ liệu sẽ được tách riêng trong báo cáo:** (1) autocomplete, (2) xu hướng tương đối từ Trends, (3) lượt tìm kiếm tuyệt đối: **loại (3) không có ở đâu trong ba nguồn này** nên báo cáo sẽ không có "search volume".

## B. Nguồn để hoàn thiện kiểm chứng bài (không thuộc 3 trang trên; chỉ đọc trang công khai)
| Bài | Domain đề nghị | Vì sao | Tìm thấy qua tìm kiếm (chưa mở) |
|---|---|---|---|
| N03-027 rã đông | `www.cfs.gov.hk` (Trung tâm An toàn thực phẩm Hồng Kông) | cơ quan chính phủ, thay USDA đang chặn | trang "five keys defrosting" |
| N03-027 | `www.canada.ca` (Health Canada) | cơ quan chính phủ | trang "defrosting safety" |
| N10-007 đuôi -s | `opentextbooks.rug.nl` (giáo trình mở, Đại học Groningen) | giáo trình ngữ âm | mục 2.1 "plural, third person singular..." |
| N10-007 | `www.uv.es` (Đại học Valencia) | tài liệu ngữ âm | trang "s endings" |
Em đề xuất duyệt riêng từng domain. Từ chối thì bài vẫn ở trạng thái chờ.

## Cam kết
Chỉ dữ liệu công khai, chỉ đọc (GET). Không đăng nhập, không đổi tài khoản, không vượt CAPTCHA hay cơ chế bảo vệ truy cập, không tải hàng loạt.
