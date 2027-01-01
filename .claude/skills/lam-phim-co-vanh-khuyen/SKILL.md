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
- Kết: nhắc lại nguyên câu, một lời khuyên ngắn của cô, rồi một câu hỏi về chính con để mời viết bình luận. Tình huống bạn Tí chỉ dùng khi không làm gãy mạch; có thì nghỉ rõ trước đó.
- **Làm bản đầy đủ, khoảng 90 đến 100 giây, kể cả cho video dọc.** Bản rút còn 60 giây của phim bó đũa bị chủ app chê là "chưa truyền tải được hết thông điệp". Thông điệp cần đủ năm bước: lúc đầu sai thế nào, thử thách, người lớn làm cho thấy, lời giảng trọn ý, rồi **nhân vật đổi khác nhìn thấy được**.
- Cho nhân vật đổi khác bằng chính việc đã làm sai lúc đầu: cái chổi hai anh em đùn đẩy ở đầu phim, cuối phim anh quét, em bưng rổ hốt lá (`mLam`). Trẻ tự rút ra bài học, không cần giảng thêm.
- Trước lời giảng, cho trẻ trong phim hỏi một câu ("Ơ, sao bà bẻ được ạ?") để lời giảng thành câu trả lời.
- Giữa phim có một câu đố trước lúc gay cấn nhất ("Đố con, bó đũa có gãy không?") rồi nghỉ gần một giây cho trẻ đoán.
- Lời khen mới phải được duyệt trước.

## Giọng và tiếng

- Trẻ em: giọng cô bản H. Người lớn: bản K. Mỗi vai một giọng nghe ra khác nhau (bảng `VAI` trong `thu_phim.py`).
- Lời kể 3,8 đến 4,6 tiếng mỗi giây, lên xuống tự nhiên; đoạn bạn Tí không nhanh hơn cũng không chậm hơn.
- Cụm đi liền thì đọc liền, đừng để dấu phẩy cắt: "các cháu ạ", "văn hay chữ tốt". Phụ đề có thể giữ dấu phẩy, bản đọc bỏ đi (mục `doc`).
- Nghe kỹ chữ dễ sai: "đồ" thành "đô" hay "đò", dấu ngã, "nhé", chữ có vần "o". Máy chấm được chữ, không chấm được hay dở: phải nói với chủ app là cần nghe lại.
- Nền chỉ có tiếng chim, sáo trúc, tiếng thiên nhiên, nhỏ hơn lời nhiều. Tiếng động khớp hình (rắc, cọc, bước chân, nước).
- Đổi nhịp và cao độ của giọng bằng một lượt PSOLA (`mot_luot` trong `tao_giong.py`), không dùng rubberband: nó làm nhòe phụ âm đầu, "con" nghe ra "không". Tiếng không dấu bị vút lên ("bây giờ" nghe ra "bấy giờ") thì `lech_bang` bắt được và ép ngang lại.

## Hình: danh sách soát bằng mắt

Tay
- Tay trái, tay phải đúng bên; khuỷu gập đúng chiều, không bẻ chéo ra trước.
- **Bàn tay phải ôm lấy vật**: bốn ngón quấn qua vật, ngón cái đè lên trên, vật dài thò ra ngoài hai bàn tay, thấy cả hai ống tay áo. Dùng `om(A)` rồi `cam(A, vat)`; vật dựng hay nghiêng thì khai `A.gT`, `A.gS` là góc của vật. Nắm tròn đặt cạnh vật từng bị chê. Phóng to ảnh cỡ thật để xem từng chỗ cầm, nhất là lúc vừa cắt cảnh và lúc đang đưa vật qua lại.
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

## Tranh của chủ app là MẪU để vẽ lại (cách đang dùng)

Chủ app gửi tranh thì **vẽ lại nhân vật và cảnh theo tranh**, có khớp để cử động. Không cắt tranh ra ghép: chủ app đã chê bản ghép vì người cứng đơ, nền nhòa. Mẫu: `site/nguoimau.js` (người), `site/canhtuoi.js` (cảnh), `site/phim_motcay.js` (phim).
1. Chốt lời, gửi chủ app bảng thao tác đánh số. **Đọc lại từng thao tác xem có đúng ý câu chuyện không trước khi gửi**: "tị nạnh" là đùn đẩy việc cho nhau, không phải giằng nhau cái chổi. Ghi rõ nét mặt, đồ vật, kiểu tóc và áo; xin tranh không chữ, không bong bóng thoại.
2. Vẽ khuôn mặt bằng cách **đặt lưới tọa độ lên tranh mẫu rồi chép đường viền**, không vẽ theo trí nhớ (vẽ theo trí nhớ từng bị chê "xấu đui"). Khuôn mặt, tóc, mắt là phần chủ app xét kỹ nhất.
3. Đặt mặt vẽ lại cạnh mặt mẫu thành một ảnh so sánh, tự sửa cho giống, gửi chủ app duyệt **trước khi dựng phim**.
4. Dựng xong soát từng cảnh như danh sách ở trên.
- Đổi nhân vật cho cả phim: khai bảng tên ở đầu tệp phim (`VAI_`), đổi cảnh bằng `CANH.tuoi`. Người mới đầu to, thân thấp hơn: cách nhau ít nhất 230 đơn vị thì mặt không chồng nhau.
- Tay đặt vào vật (chổi, cán gánh): phải có `tgw: 1, tsw: 1`, thiếu thì tay bay lên trước mặt.
- Tranh và bộ hình của chủ app **không đẩy lên GitHub công khai**.

## Tiếng động

- Mỗi động tác có một tiếng thật của riêng nó, khớp đúng lúc: bước chân, chổi quét, gỗ kẽo kẹt, đũa gãy, ngã, nước rót, vỗ cánh. Chủ app chê bản đầu là "âm thanh chưa sống động".
- Tiếng nằm trong `giong/nen.js`, tạo bằng `cong-cu/tao_dong.py` (chạy sau `tao_nen.py`). Gọi bằng `q.tieng('gay', ms)`. Có sẵn: ken, ken2, gay, gay2, roidua, nga, boing2, quet, gio, chan, rot, gacuc, gagay, canh.
- **Không dùng tiếng cười, tiếng reo lấy từ kho tiếng có sẵn**: chủ app chê "không ổn tí nào", nghe lạc với nhân vật. Vui thì diễn bằng nét mặt; muốn có tiếng cười thì xin chủ app thu thật.

## Mẹo dựng cảnh

- `may: [[giây, x, y, phóng]]`: y càng âm thì hình càng xuống thấp. Phóng 1,0 thấy khoảng 1090 đơn vị bề ngang; chừa 90 đơn vị quanh tâm mỗi khuôn mặt.
- Người vẽ gấp đôi khung riêng: điểm ngoài đời X, trong khung người là (X − x) / 2.
- Cầm vật bằng hai tay: hàm `cam` và `haiTay` trong `phim_motcay.js`. Nắm vật dài một tay: đưa tay ra `tgx` khoảng 60 để vật đứng ngoài mặt.
- Hai người kiểu cũ đứng cách nhau ít nhất 175 đơn vị, kiểu mới 230 đơn vị, để mặt không chồng nhau.
- Máy chật bộ nhớ thì soát từng nhóm 2 đến 3 cảnh. Không vừa xuất phim vừa thu lời phim.
