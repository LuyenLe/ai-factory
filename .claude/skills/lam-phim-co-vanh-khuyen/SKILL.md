---
name: lam-phim-co-vanh-khuyen
description: Làm hoặc sửa phim hoạt hình kể chuyện thành ngữ, tục ngữ, ca dao của app Cô giáo Vành Khuyên (apps/thay-do-coc). Dùng mỗi khi viết kịch bản, thu lời, dựng cảnh, soát hay xuất một phim mới, và khi chủ app góp ý một phim đã gửi.
---

# Làm phim Cô giáo Vành Khuyên

Phim mẫu đã được duyệt: `maisat` (Có công mài sắt có ngày nên kim). Phim mới giữ đúng nét vẽ, giọng và nhịp của phim đó. Mọi quy tắc dưới đây đều từ một lần chủ app phải góp ý; làm đúng ngay từ đầu để không phải sửa lại.

Thư mục làm việc: `apps/thay-do-coc`. Kho này công khai: không đưa lên tệp giọng (`site/giong/`), bản ghi âm, hình cô Vành Khuyên (`site/hinh/`), ảnh nhân vật mẫu.

## Các bước, theo đúng thứ tự

1. **Kịch bản, rồi chờ duyệt.** Gửi lời thoại bằng chữ, đánh dấu ai nói. Chưa duyệt lời thì chưa vẽ. Khi chủ app sửa câu, dùng đúng câu đó, chỉ chữa lỗi gõ và báo đã chữa chữ nào.
   Lời đã duyệt thì gửi **bảng thao tác đánh số** (mỗi cảnh: ai, làm gì, nét mặt, khung hình, bao nhiêu giây). Chủ app vẽ mẫu hoặc tạo hình rồi đưa lại; không tự vẽ nhân vật mới. Nhân vật, bối cảnh được đổi giữa các phim, nhưng trong một phim phải giữ nguyên.
2. **Lời vào `site/kich.js`**, mã phim là mã của câu trong app. Câu nào chữ lớn đã hiện nguyên câu thì ghi vào `an` để khỏi trùng phụ đề.
3. **Lời giả để dựng hình ngay:** `node cong-cu/loi_gia.js <mã>`. Thu giọng thật chạy nền cùng lúc: `thu_phim.py <mã>` (cách chạy ở đầu tệp).
4. **Dựng cảnh trong `site/phim_<mã>.js`**, thêm tệp vào `site/index.html`. Lấy `phim_motcay.js` làm khuôn; đồ nghề chung ở `HOATHINH.BO`, nhân vật ở `site/nguoixua.js`.
5. **Soát bằng máy:** `node cong-cu/soat_phim.js <mã> doc` (thêm `4,5` để soát riêng cảnh 4 và 5). Sửa đến khi chỉ còn chỗ cố ý.
6. **Soát bằng mắt** ảnh ghép theo danh sách bên dưới. Máy không thấy được tay cầm sai hay dáng gượng.
7. Có giọng thật rồi thì **soát lại cả phim** (mốc chữ đổi theo giọng), xem điểm từng câu thu; câu điểm thấp thì thu lại.
8. **Xuất:** `node cong-cu/quay.js c:<mã> doc <tệp.mp4>` (chạy nền, khoảng 6 phút). Xem ảnh ghép của tệp đã xuất và đo độ to (khoảng −15 LUFS, đỉnh dưới −1 dB để không rè) rồi mới gửi.
9. Chủ app góp ý chỗ nào: sửa, **thêm quy tắc vào tệp này**, và nếu máy đo được thì thêm phép đo vào `soat_phim.js`.

## Chuyện kể

- Mở đầu bằng **tên phim, ngắn gọn**; không mở bằng câu hỏi. Câu ngắn thì lấy nguyên câu ("Có công mài sắt có ngày nên kim"); câu dài thì lấy tên chuyện ("Câu chuyện bó đũa") và để nguyên câu làm bài học cuối phim. Nhấn cao hơn ở vế đầu (`cao`). Nghỉ khoảng 1,5 giây rồi mới vào chuyện.
- Chuyện phải có **nguyên cớ**: nhân vật đang vướng điều gì, ai chỉ cho, làm thử ra sao, kết quả thế nào. Thường là chuyện trong một gia đình.
- Người lớn trong chuyện giảng bằng việc làm trước, lời nói sau; chỉ kể một tấm gương trong sử nước ta khi nó nối thẳng vào chuyện. **Không chen ví dụ lịch sử vào giữa chuyện gia đình**: đoạn Ngô Quyền trong phim bó đũa làm gãy mạch, chủ app đã bỏ. Chuyện lịch sử hay thì làm phim riêng. Chi tiết lịch sử phải đúng.
- Bối cảnh là **thời xưa**: áo quần, nhà tranh, đồ dùng xưa. Không chen ví dụ thời nay vào giữa chuyện.
- Kết: nhắc lại nguyên câu, một lời khuyên ngắn của cô, một tình huống của bạn Tí, rồi mời viết bình luận. Nghỉ rõ trước phần bạn Tí.
- Mỗi chuyện hai bản: **bản ngắn 45 đến 55 giây** (trọn chuyện, một câu chốt, một câu hỏi) để đăng video dọc, **bản dài 75 đến 95 giây** thêm phần làm hoà và tình huống bạn Tí. Cảnh dùng chung, danh sách riêng (`DIEN.bodua` là mẫu bản ngắn).
- Giữa phim có một câu đố trước lúc gay cấn nhất ("Đố con, bó đũa có gãy không?") rồi nghỉ gần một giây cho trẻ đoán.
- Lời khen mới phải được duyệt trước.

## Giọng và tiếng

- Trẻ em: giọng cô bản H. Người lớn: bản K. Mỗi vai một giọng nghe ra khác nhau (bảng `VAI` trong `thu_phim.py`).
- Lời kể 3,8 đến 4,6 tiếng mỗi giây, lên xuống tự nhiên; đoạn bạn Tí không nhanh hơn cũng không chậm hơn.
- Cụm đi liền thì đọc liền, đừng để dấu phẩy cắt: "các cháu ạ", "văn hay chữ tốt". Phụ đề có thể giữ dấu phẩy, bản đọc bỏ đi (mục `doc`).
- Nghe kỹ chữ dễ sai: "đồ" thành "đô" hay "đò", dấu ngã, "nhé", chữ có vần "o". Máy chấm được chữ, không chấm được hay dở: phải nói với chủ app là cần nghe lại.
- Nền chỉ có tiếng chim, sáo trúc, tiếng thiên nhiên, nhỏ hơn lời nhiều. Tiếng động khớp hình (rắc, cọc, bước chân, nước).

## Hình: danh sách soát bằng mắt

Tay
- Tay trái, tay phải đúng bên; khuỷu gập đúng chiều, không bẻ chéo ra trước.
- Tay cầm quạt, cầm đồ luôn ở **trước** thân, không đưa ra sau lưng. Vật vẽ trên thân, dưới bàn tay cầm nó.
- Lúc nói chuyện tay dưới vai, cử động nhỏ.
- Khoác vai, xoa đầu: tay vòng **sau** đầu người kia, không ngang mặt.
- Viết: ngồi hướng vào bàn, chân, thân và tay cùng một hướng, bút ở tay phải.

Mặt và miệng
- Không gì che mặt: tay, đồ cầm, bướm, sao, ánh sáng, chữ, người khác. Giáo, cờ, cọc cầm ngoài khuôn mặt; cờ cao hơn đầu.
- Miệng bà mở vừa phải. Miệng khớp tiếng, người không nói thì ngậm miệng.
- Mặt không bị mép khung cắt. Đám đông đi qua khung thì được.

Thân và chuyển động
- Có đà, có nhún, có nhịp thở; không trượt ngang như tờ giấy. Người nghe cũng cử động nhẹ, mắt nhìn vào việc đang xảy ra.
- Trẻ nhỏ phải ra trẻ nhỏ: thân ngắn, đầu tròn to, mắt to và thấp, má phính, mái che trán, áo màu tươi. Lấy tóc búi và nét mặt người lớn vẽ nhỏ lại thì trông già (em gái phim bó đũa từng bị). Nhân vật mới: vẽ chân dung cạnh nhân vật cũ, xem trước khi dựng cảnh.
- Tỉ lệ và nét viền theo ảnh nhân vật mẫu của chủ app; bà cháu giữ nguyên dáng qua các phim.

Chữ
- Chữ lớn 2 đến 4 tiếng, hiện đúng lúc đọc tới, không tự rớt dòng: câu dài thì ngắt sẵn bằng ` / `.
- Chữ lớn không đè đầu nhân vật; phụ đề không che chỗ đang có việc (chậu nước, luống rau, chân thuyền). Nâng hoặc lùi máy quay để chừa chỗ.
- Phụ đề đủ dấu câu, tối đa bốn dòng (lời dài tự chia hai lượt).

## Để phim cuốn (đang thử, chờ chủ app duyệt)

Chủ app thấy bản đầu của phim bó đũa "chưa được hay lắm". Đem ảnh từng giây ra xem thì thấy: máy quay đứng xa suốt phim, người đứng thành hàng gần như không đổi dáng, mặt chỉ chiếm một phần nhỏ khung, phần ba dưới là cỏ trống, lời kể nói hộ hết việc.
- **Mở bằng việc đang xảy ra**, không mở bằng người đứng yên: chuyện gay cấn hoặc buồn cười nhất nằm trong 2 giây đầu, rồi tên phim mới hiện.
- **Đổi khung hình theo lời**: toàn cảnh, hai người, cận mặt người đang nói, cận phản ứng. Một khung không quá 3 đến 4 giây (`mayCat`).
- **Diễn thay cho đứng**: mỗi câu lời kể có một việc nhìn thấy được, tắt tiếng vẫn hiểu. Nét mặt làm mạnh hơn đời thật.
- Mỗi cảnh có **một chỗ bất ngờ hoặc buồn cười**, có tiếng động đi kèm.
- Cảnh nối cảnh bằng **cắt thẳng** (`cat: 1`), không mờ chồng: mờ chồng cùng một nhân vật ra hai bóng, và nhân vật cảnh sau bay đè lên cảnh trước.
- Chừa mép cho nút của TikTok, YouTube: chữ quan trọng nằm trong khoảng 6% đến 82% chiều cao. Dòng chữ lớn dài thì hạ máy quay để cây, đầu người nằm dưới chữ.
- Trong cảnh `cat`, `luc()` vẫn chạy tiếp sau khi câu đọc xong; hành động kéo dài quá câu (bẻ ba chiếc đũa) mới diễn đủ.

## Phim dựng từ tranh của chủ app (cách ưu tiên)

Tranh chủ app gửi đẹp hơn hình vẽ bằng mã và tốn ít công hơn hẳn. Phim mẫu: `site/phim_bodua.js` (bản ngắn, dùng 14 trong 19 tranh).
1. Chốt lời, rồi gửi chủ app bảng thao tác đánh số. **Đọc lại từng thao tác xem có đúng ý câu chuyện không trước khi gửi**: mình từng ghi "giằng cái chổi" cho cảnh tị nạnh, trong khi tị nạnh là đùn đẩy việc cho nhau; tranh vẽ theo bảng nên sai theo.
2. Trong bảng ghi rõ: nét mặt từng người, đồ vật còn nguyên hay đã gãy, kiểu tóc và áo giữ y nhau ở mọi tranh, nhân vật khác nhau mặc khác màu. Xin tranh không có chữ, không có bong bóng thoại, mỗi tranh một tệp nếu được.
3. Tách lớp: `tach_tranh.py bảng.webp thư_mục_ra --mau thư_mục_mẫu [--them ...]`. Tự cắt ô, phóng nét gấp 4, tách nhân vật khỏi nền, lấp nền, nối thêm trời cho chữ lớn. Xem lớp nhân vật có sót tay hay đồ cầm không; sót thì thêm vùng bằng `--them`. Cần `m.onnx` (realesr-animevideov3) và `isnetis.onnx` (skytnt/anime-seg) từ Hugging Face.
4. Dựng bằng `HOATHINH.BO.phimTranh`: mỗi cảnh là một bảng khung hình theo lời (`khi`, `so`, `x`, `z`, `hieu`, `noi`). Không vẽ thêm người.
5. Tranh chiếm phần trên, phụ đề nằm trong dải kem bên dưới, không che tranh.
- Sau khi dựng, xem nối trời phía trên có lộ đường ngang không; tranh có bong bóng thoại thì thêm `--bong`.
- Tranh của chủ app để ở `site/hinh/<phim>/`, **không đẩy lên GitHub công khai**.

## Mẹo dựng cảnh

- `may: [[giây, x, y, phóng]]`: y càng âm thì hình càng xuống thấp. Phóng 1,0 thấy khoảng 1090 đơn vị bề ngang; chừa 90 đơn vị quanh tâm mỗi khuôn mặt.
- Người vẽ gấp đôi khung riêng: điểm ngoài đời X, trong khung người là (X − x) / 2.
- Cầm vật bằng hai tay: hàm `cam` và `haiTay` trong `phim_motcay.js`. Nắm vật dài một tay: đưa tay ra `tgx` khoảng 60 để vật đứng ngoài mặt.
- Hai người đứng cách nhau ít nhất 175 đơn vị để mặt không chồng nhau.
- Máy chật bộ nhớ thì soát từng nhóm 2 đến 3 cảnh. Không vừa xuất phim vừa thu lời phim.
