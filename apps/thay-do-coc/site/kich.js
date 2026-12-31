/* Kịch bản phim hoạt hình. thoai: { khoá: [vai, lời] }, vai: thay, ba, be, em, ti. Cảnh diễn nằm trong hoathinh.js (DIEN).
   Chuyện của câu cổ thì dựng bối cảnh thời xưa, ví dụ cũng lấy gương người xưa. an: lời không hiện phụ đề vì đã có chữ lớn.
   doc: cách đọc khác với phụ đề (bỏ dấu phẩy cho liền mạch).
   nhanh: hệ số tốc độ của câu nói (1.1 là nhanh hơn 10%).
   Lời của vai thay (người kể) tự chọn nhịp và nghỉ theo dấu câu.
   cao: nâng giọng từng vế (nửa cung), các vế cách nhau bằng chỗ nghỉ.
   Đổi lời thì thu lại bằng cong-cu/thu_phim.py */
const KICH = {
maisat: { an: ['m1', 'c1'], doc: { a2: 'Bà đang mài thanh sắt này thành cây kim để may vá cháu ạ.' }, cao: { m1: [2.4, .3] }, thoai: {
  m1: ['thay', 'Có công mài sắt, có ngày nên kim!'],
  s1: ['thay', 'Ngày xưa, trong một gia đình nọ, có một cậu bé rất lười học.'],
  s2: ['be', 'Khó quá, cháu không học nữa đâu!'],
  s3: ['thay', 'Bà thấy vậy, bèn mang ra một thanh sắt to, rồi ngồi mài trước sân.'],
  a1: ['be', 'Bà ơi, bà đang làm gì thế ạ?'],
  a2: ['ba', 'Bà đang mài thanh sắt này thành cây kim để may vá, cháu ạ.'],
  a3: ['be', 'Thanh sắt to như thế, bà mài đến bao giờ mới thành cây kim được ạ?'],
  a4: ['ba', 'Hôm nay mài một ít, ngày mai mài một ít, sẽ có ngày nó thành kim.'],
  a5: ['ba', 'Cháu đi học cũng thế. Mỗi ngày học một ít, sẽ có ngày thành tài.'],
  k1: ['ba', 'Lại đây, bà kể cháu nghe chuyện người xưa.'],
  d1: ['ba', 'Cao Bá Quát thuở đi học viết chữ rất xấu. Tối nào ông cũng luyện chữ đến khuya.'],
  d2: ['ba', 'Về sau, ông nổi tiếng khắp nước là người văn hay chữ tốt.'],
  e1: ['ba', 'Người ta kể rằng, Mạc Đĩnh Chi nhà nghèo, phải bắt đom đóm làm đèn để học.'],
  e2: ['ba', 'Vậy mà ông đỗ Trạng nguyên đấy!'],
  b1: ['thay', 'Từ đó, cậu bé chăm học hẳn lên. Bài khó mấy, cậu cũng không bỏ cuộc.'],
  b2: ['thay', 'Cuối năm, cậu học giỏi nhất lớp, được thầy đồ khen.'],
  b3: ['be', 'Bà ơi, cháu được thầy khen rồi ạ!'],
  c1: ['thay', 'Có công mài sắt, có ngày nên kim!'],
  c2: ['thay', 'Cứ kiên trì từng chút một, việc khó mấy cũng làm được.'],
  g1: ['thay', 'Bạn Tí cũng đang tập thổi sáo. Nhưng mới có hai hôm, bạn ấy đã kêu:'],
  g2: ['ti', 'Khó quá, tớ nghỉ thôi!'],
  g3: ['thay', 'Con sẽ nói gì với Tí? Viết vào phần bình luận cho cô nhé!'] } },
motcay: { ten: 'Câu chuyện bó đũa', an: ['m1', 'c1'], cao: { m1: [1.5], s2: [0, 1.6], s3: [.4, 2] }, doc: { e1: 'Từ đó, hai anh em làm gì cũng có nhau. Anh gánh nước. Em tưới rau.', e2: 'Vườn nhà, xanh tốt nhất làng.' }, thoai: {
  m1: ['thay', 'Câu chuyện bó đũa.'],
  s1: ['thay', 'Ngày xưa, có hai anh em suốt ngày cãi nhau. Việc gì cũng tị, chẳng ai chịu giúp ai.'],
  s2: ['be', 'Em làm đi, anh không làm đâu!'],
  s3: ['em', 'Anh làm đi, em cũng không làm!'],
  a1: ['thay', 'Bà thấy vậy, bèn gọi hai cháu lại, đưa ra một bó đũa.'],
  a2: ['ba', 'Cháu nào bẻ gãy được bó đũa này, sẽ được bà thưởng.'],
  h1: ['thay', 'Đố con, bó đũa có gãy không?'],
  a3: ['thay', 'Người anh bẻ đỏ cả mặt. Người em cũng gắng hết sức. Bó đũa vẫn không gãy.'],
  a4: ['be', 'Khó quá bà ơi, không ai bẻ nổi đâu ạ!'],
  b1: ['thay', 'Bà liền cởi dây buộc, rồi lần lượt bẻ gãy từng chiếc đũa.'],
  b2: ['ba', 'Nếu bẻ từng chiếc đũa thì rất dễ, bẻ cả bó thì rất khó.'],
  b3: ['ba', 'Khi các cháu không đoàn kết, cũng sẽ giống như từng chiếc đũa đơn lẻ.'],
  b4: ['ba', 'Khi anh em cháu biết đoàn kết, đùm bọc, giúp đỡ lẫn nhau, thì sẽ giống như một bó đũa vậy.'],
  e1: ['thay', 'Từ đó, hai anh em làm gì cũng có nhau. Anh gánh nước, em tưới rau.'],
  e2: ['thay', 'Vườn nhà xanh tốt nhất làng.'],
  c1: ['thay', 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao!'],
  c2: ['thay', 'Biết chung sức, việc lớn mấy cũng xong.'],
  g1: ['thay', 'Bạn Tí đẩy xe lúa lên dốc một mình, đẩy mãi không được. Các bạn đứng bên đường nhìn.'],
  g2: ['thay', 'Nếu con ở đó, con sẽ làm gì? Viết vào phần bình luận cho cô nhé!'] } },
/* bản ngắn của Câu chuyện bó đũa, để đăng video dọc */
bodua: { ten: 'Câu chuyện bó đũa', an: ['m1', 'c1'], cao: { m1: [1.5], s2: [0, 1.6], s3: [.4, 2] }, thoai: {
  m1: ['thay', 'Câu chuyện bó đũa.'],
  s1: ['thay', 'Ngày xưa, có hai anh em, việc gì cũng đùn đẩy cho nhau.'],
  s2: ['be', 'Em làm đi, anh không làm đâu!'],
  s3: ['em', 'Anh làm đi, em cũng không làm!'],
  a1: ['thay', 'Bà thấy vậy, bèn gọi hai cháu lại, đưa ra một bó đũa.'],
  a2: ['ba', 'Cháu nào bẻ gãy được bó đũa này, sẽ được bà thưởng.'],
  h1: ['thay', 'Đố con, bó đũa có gãy không?'],
  a3: ['thay', 'Người anh bẻ đỏ cả mặt. Người em cũng gắng hết sức. Bó đũa vẫn không gãy.'],
  b1: ['thay', 'Bà liền cởi dây buộc, rồi lần lượt bẻ gãy từng chiếc đũa.'],
  b4: ['ba', 'Khi anh em cháu biết đoàn kết, đùm bọc, giúp đỡ lẫn nhau, thì sẽ giống như một bó đũa vậy.'],
  c1: ['thay', 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao!'],
  g3: ['thay', 'Còn con, con đã giúp anh chị em việc gì? Viết vào phần bình luận cho cô nhé!'] } } };
