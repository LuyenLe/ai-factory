/* Viết theo kiểu bài từng lớp (p 'van', kb: 1) và đọc hiểu (p 'doc', doan: [tên, đoạn văn]). Cùng dạng với hoc.js.
   mau của kiểu bài: khung bài, rồi hai bài mẫu; các đoạn đọc đều tự viết. */
/* ===== LỚP 1 ===== */
HOC({ i: 'v1gt', l: 1, p: 'van', kb: 1, t: 'Giới thiệu bản thân', y: 'Gặp bạn mới, con nói gì trước? Con nói tên, lớp, rồi nói điều con thích.',
mau: [['Tên em là gì? Em học lớp nào? Em thích gì?', 'Trả lời ba câu hỏi này là đủ một lời giới thiệu.'], ['Em tên là Minh. Em học lớp 1A. Em thích đá bóng.', 'Ba câu, mỗi câu trả lời một câu hỏi.'], ['Em là Lan. Em học lớp 1B. Em thích vẽ mèo vì mèo rất dễ thương.', 'Bạn Lan nói thêm vì sao thích, nên ta nhớ bạn ấy hơn.']],
meo: 'Tên, lớp, điều em thích.', b: [
['Câu nào dùng để nói tên mình?', ['Em tên là Hà.', 'Em thích kem.', 'Trời hôm nay nắng.'], 'Câu có chữ tên là cho biết tên.'],
['Câu nào cho biết bạn học lớp nào?', ['Em học lớp 1C.', 'Em có một em bé.', 'Em thích hát.'], 'Lớp 1C là lớp của bạn.'],
['Câu nào nói về điều bạn thích?', ['Em thích chơi cờ.', 'Em là Nam.', 'Em học lớp 1A.'], 'Có từ thích.'],
['Tên người viết thế nào mới đúng?', ['Em tên là Hoa.', 'Em tên là hoa.', 'em tên là hoa.'], 'Tên người phải viết hoa. Đầu câu cũng viết hoa.'],
['Khi giới thiệu, câu nào nên nói đầu tiên?', ['Em tên là Tú.', 'Em thích ăn xoài.', 'Tạm biệt bạn nhé.'], 'Nói tên trước để bạn biết gọi mình thế nào.'],
['Câu nào nói rõ vì sao thích?', ['Em thích mưa vì được nghe tiếng tí tách.', 'Em thích mưa.', 'Em và mưa.'], 'Sau chữ vì là lý do.']],
de: 'Viết 3 câu giới thiệu: tên con, lớp con, điều con thích.', goi: ['hoa', 'cham', 'cau3'] });
HOC({ i: 'v1tranh', l: 1, p: 'van', kb: 1, t: 'Nhìn tranh viết câu', y: 'Nhìn tranh, con hỏi: Ai đây? Đang làm gì? Ở đâu? Trả lời xong là có câu.',
mau: [['Ai? Làm gì? Ở đâu?', 'Ba câu hỏi giúp con nhìn kĩ bức tranh.'], ['Bạn nhỏ thổi sáo trên lưng trâu.', 'Ai: bạn nhỏ. Làm gì: thổi sáo. Ở đâu: trên lưng trâu.'], ['Gà mẹ dẫn đàn con đi kiếm mồi trong vườn.', 'Con vật cũng trả lời được câu hỏi ai.']],
meo: 'Hỏi ai, làm gì, ở đâu, rồi ghép lại thành câu.', b: [
['Tranh vẽ bà quét sân. Câu nào đúng với tranh?', ['Bà quét sân.', 'Bà nấu cơm.', 'Bé quét nhà.'], 'Ai: bà. Làm gì: quét sân.'],
['Tranh vẽ hai bạn thả diều. Câu nào đúng?', ['Hai bạn thả diều trên đê.', 'Một bạn thả diều.', 'Hai bạn đi bơi.'], 'Tranh có hai bạn và cánh diều.'],
['Câu nào trả lời đủ ai, làm gì, ở đâu?', ['Mèo ngủ trên ghế.', 'Mèo ngủ.', 'Trên ghế.'], 'Ai: mèo. Làm gì: ngủ. Ở đâu: trên ghế.'],
['“Bố ... cây trong vườn.” Từ nào hợp?', ['tưới', 'ăn', 'mặc'], 'Bố tưới cây.'],
['“... bơi dưới ao.” Từ nào hợp?', ['Đàn vịt', 'Cái bàn', 'Quyển sách'], 'Vịt biết bơi.'],
['Trong câu “Mẹ hái rau ngoài vườn”, chữ nào cho biết ở đâu?', ['ngoài vườn', 'mẹ', 'hái rau'], 'Ngoài vườn là nơi mẹ hái rau.']],
de: 'Nhìn quanh nhà, chọn một người đang làm việc. Viết 2 câu: ai, làm gì, ở đâu.', goi: ['hoa', 'cham', 'dai'] });
/* ===== LỚP 2 ===== */
HOC({ i: 'v2viec', l: 2, p: 'van', kb: 1, t: 'Kể một việc em đã làm', y: 'Kể một việc, con nói việc gì, lúc nào, làm ra sao, và làm xong thấy thế nào.',
mau: [['Việc gì? Lúc nào? Làm thế nào? Em thấy thế nào?', 'Bốn câu hỏi là khung của đoạn văn.'], ['Chiều qua, em giúp mẹ nhặt rau. Em ngắt từng lá, bỏ lá già. Rồi em rửa rau thật sạch. Mẹ khen em khéo tay. Em vui lắm.', 'Có lúc nào, việc gì, từng bước làm, và cảm xúc ở cuối.'], ['Sáng chủ nhật, em tưới cây cùng ông. Em xách ca nước nhỏ. Nước chảy xuống gốc, đất kêu lách tách. Lá cây sáng bóng lên. Em thấy cây như đang cười.', 'Có tiếng nghe được và một câu kết ngộ nghĩnh.']],
meo: 'Việc gì, lúc nào, làm ra sao, em thấy thế nào.', b: [
['Câu nào nên đứng đầu đoạn kể?', ['Tối qua, em gấp quần áo giúp bà.', 'Em thấy rất vui.', 'Sau đó, em cất vào tủ.'], 'Câu đầu cho biết việc gì và lúc nào.'],
['Câu nào kể rõ cách làm?', ['Em vuốt phẳng áo rồi gấp làm đôi.', 'Em làm việc.', 'Em gấp xong rồi.'], 'Vuốt phẳng, gấp đôi là từng bước cụ thể.'],
['Câu nào nói cảm xúc?', ['Nhìn chồng áo ngay ngắn, em thích mê.', 'Em cất áo vào tủ.', 'Áo có màu xanh.'], 'Thích mê là cảm xúc.'],
['Từ nào nối hai việc xảy ra liền nhau?', ['rồi', 'nhưng', 'vì'], 'Làm việc này rồi làm việc kia.'],
['Đang kể chuyện nhặt rau, câu nào bị lạc?', ['Nhà em có ti vi to.', 'Em bỏ lá già.', 'Em rửa rau hai lần.'], 'Cái ti vi không liên quan đến việc nhặt rau.'],
['Câu nào hợp để kết đoạn kể việc giúp ông?', ['Em mong mai lại được giúp ông.', 'Đầu tiên, em lấy ca nước.', 'Ông em có chiếc mũ.'], 'Câu kết nói mong muốn hoặc cảm xúc.']],
de: 'Viết 4 đến 5 câu kể một việc con đã làm ở nhà.', goi: ['hoa', 'cham', 'cau4', 'xuc'] });
HOC({ i: 'v2do', l: 2, p: 'van', kb: 1, t: 'Giới thiệu một đồ vật', y: 'Muốn người khác hình dung ra đồ vật, con nói từ to đến nhỏ: cả đồ vật trước, từng phần sau.',
mau: [['Đồ vật gì? Hình dáng, màu sắc? Dùng làm gì? Em giữ nó thế nào?', 'Đi theo bốn ý này thì không sợ bí.'], ['Em có chiếc bút chì màu vàng. Thân bút tròn và dài. Đầu bút nhọn như chiếc gai. Em dùng bút để vẽ. Vẽ xong, em cất bút vào hộp.', 'Có màu, hình dáng, một so sánh, rồi đến công dụng và cách giữ.'], ['Chiếc nón của bà đã cũ. Nón có hình chóp, lợp lá trắng ngà. Quai nón màu tím. Trưa nắng, bà quạt nón cho em mát. Em thương chiếc nón như thương bà.', 'Đồ vật gắn với một người, nên đoạn văn có tình cảm.']],
meo: 'Cả đồ vật trước, từng phần sau, rồi đến công dụng và tình cảm.', b: [
['Câu nào nói hình dáng?', ['Hộp bút hình chữ nhật.', 'Em rất quý hộp bút.', 'Mẹ mua hộp bút ở chợ.'], 'Hình chữ nhật là hình dáng.'],
['Câu nào nói công dụng?', ['Cặp giúp em đựng sách vở.', 'Cặp có màu đỏ.', 'Cặp hơi nặng.'], 'Giúp em đựng sách vở là công dụng.'],
['Câu nào nói tình cảm?', ['Em giữ chiếc đồng hồ như giữ một người bạn.', 'Đồng hồ có ba kim.', 'Đồng hồ kêu tích tắc.'], 'Coi như người bạn là tình cảm.'],
['Nên tả theo thứ tự nào?', ['Cả chiếc cặp, rồi quai, rồi khoá', 'Khoá, rồi trời mưa, rồi quai', 'Quai, rồi bạn Lan, rồi khoá'], 'Tả từ to đến nhỏ, không xen chuyện khác.'],
['Câu nào giúp hình dung rõ hơn?', ['Thước kẻ trong veo như miếng băng mỏng.', 'Thước kẻ rất đẹp.', 'Thước kẻ là thước kẻ.'], 'So với miếng băng nên ta hình dung ra ngay.'],
['“Chiếc ô xoè ra như ...” chọn gì hợp?', ['cây nấm khổng lồ', 'cái đũa', 'viên bi'], 'Ô xoè tròn giống mũ nấm.']],
de: 'Viết 4 đến 5 câu giới thiệu một đồ vật con dùng hằng ngày.', goi: ['hoa', 'cham', 'cau4', 'nhu'] });
HOC({ i: 'v2nguoi', l: 2, p: 'van', kb: 1, t: 'Nói tình cảm với người thân', y: 'Muốn cho thấy con yêu ai, con kể một việc nhỏ người ấy làm cho con.',
mau: [['Người đó là ai? Hay làm gì cho em? Em làm gì cho người đó?', 'Việc làm nói lên tình cảm rõ hơn chữ yêu.'], ['Bà nội em tóc đã bạc. Tối nào bà cũng quạt cho em ngủ. Bàn tay bà gầy mà ấm. Em hay đấm lưng cho bà. Em mong bà sống thật lâu.', 'Có việc bà làm cho cháu và việc cháu làm cho bà.'], ['Anh Hai em hay trêu em. Nhưng trời mưa, anh nhường áo mưa cho em. Anh ướt hết vai mà vẫn cười. Em để dành cho anh cái bánh to nhất. Em thương anh lắm.', 'Một chuyện áo mưa thôi mà thấy rõ hai anh em thương nhau.']],
meo: 'Kể một việc nhỏ, đừng chỉ nói em rất yêu.', b: [
['Câu nào cho thấy mẹ thương con?', ['Mẹ thức cả đêm khi em ốm.', 'Mẹ em có tóc dài.', 'Mẹ em tên là Hoa.'], 'Thức cả đêm là một việc làm đầy yêu thương.'],
['Câu nào cho thấy em thương ông?', ['Em lấy dép cho ông mỗi sáng.', 'Ông em cao.', 'Ông em xem ti vi.'], 'Lấy dép là việc em làm cho ông.'],
['Chữ nào nói tình cảm?', ['thương', 'cao', 'nhanh'], 'Thương là từ chỉ tình cảm.'],
['Viết về bố, câu nào bị lạc?', ['Con mèo nhà em màu vàng.', 'Bố dạy em đi xe đạp.', 'Tay bố chai sần.'], 'Con mèo không phải là điều cần nói về bố.'],
['Câu nào hợp để kết đoạn viết về chị?', ['Em muốn mãi được nắm tay chị đi học.', 'Chị em học lớp 5.', 'Chị em tên là Mai.'], 'Câu kết nói mong muốn, tình cảm.'],
['Câu ca dao nào nói về cha mẹ?', ['Công cha như núi Thái Sơn', 'Rủ nhau xem cảnh Kiếm Hồ', 'Ơn trời mưa nắng phải thì'], 'Câu này ví công cha với núi lớn.']],
de: 'Viết 4 đến 5 câu về một người thân. Nhớ kể một việc người ấy làm cho con.', goi: ['hoa', 'cham', 'cau4', 'xuc'] });
HOC({ i: 'v2thiep', l: 2, p: 'van', kb: 1, t: 'Viết lời cảm ơn, xin lỗi, bưu thiếp', y: 'Lời cảm ơn, xin lỗi hay lời chúc đều cần nói rõ: gửi ai, vì việc gì, và lòng mình thế nào.',
mau: [['Gửi ai? Vì việc gì? Em mong gì? Em là ai?', 'Bốn phần của một tấm thiệp nhỏ.'], ['Cô Lan kính mến! Em cảm ơn cô đã dạy em viết chữ đẹp. Em chúc cô luôn khoẻ mạnh. Học trò của cô, Minh.', 'Có lời gọi, việc cảm ơn, lời chúc và tên người viết.'], ['Nam ơi! Tớ xin lỗi vì làm gãy bút của cậu. Tớ sẽ cẩn thận hơn. Cậu chơi với tớ nhé! Bạn của cậu, Hùng.', 'Xin lỗi thì nói rõ lỗi và hứa sửa.']],
meo: 'Gửi ai, vì việc gì, chúc hoặc hứa gì, ký tên.', b: [
['Lời gọi nào hợp khi viết cho cô giáo?', ['Cô Hoa kính mến!', 'Hoa ơi!', 'Này cô!'], 'Với thầy cô cần kính trọng.'],
['Câu cảm ơn nào rõ nhất?', ['Con cảm ơn bà đã đan khăn cho con.', 'Con cảm ơn.', 'Khăn đẹp.'], 'Nói rõ cảm ơn ai, vì việc gì.'],
['Làm đổ nước vào vở bạn, con viết gì?', ['Tớ xin lỗi vì làm ướt vở của cậu.', 'Vở cậu ướt rồi.', 'Tại cái cốc.'], 'Nhận lỗi rõ ràng, không đổ tại cái cốc.'],
['Lời chúc nào hợp với sinh nhật bạn?', ['Chúc cậu tuổi mới thật vui!', 'Chúc cậu mau khỏi ốm!', 'Chúc cậu đi đường bình an!'], 'Sinh nhật là thêm một tuổi mới.'],
['Cuối tấm thiệp cần có gì?', ['Tên người viết', 'Giá tiền', 'Bài toán'], 'Có tên thì người nhận biết ai gửi.'],
['Bạn cho mượn ô, lời nào lịch sự nhất?', ['Cảm ơn cậu, nhờ có ô mà tớ không bị ướt.', 'Ô đây.', 'Ô của cậu cũ quá.'], 'Có cảm ơn và nói rõ bạn đã giúp gì.']],
de: 'Viết một tấm thiệp cảm ơn hoặc xin lỗi một người con quý.', goi: ['hoa', 'cham', 'cau3', 'thiep'] });
/* ===== LỚP 3 ===== */
HOC({ i: 'v3ke', l: 3, p: 'van', kb: 1, t: 'Kể một chuyện đã chứng kiến', y: 'Một câu chuyện hay có một lúc hồi hộp nhất. Con kể nhanh đoạn đầu, rồi dừng lại lâu hơn ở lúc ấy.',
mau: [['Ở đâu, lúc nào? Chuyện gì xảy ra? Lúc hồi hộp nhất? Kết thúc và cảm nghĩ?', 'Khung bốn phần của đoạn kể.'], ['Giờ ra chơi, em thấy một chú chim non rơi dưới gốc bàng. Chú run lẩy bẩy, kêu chíp chíp. Bạn Hùng nhẹ nhàng bế chú lên. Cả nhóm nín thở nhìn bác bảo vệ bắc thang. Chú chim về tổ an toàn. Chúng em vỗ tay ầm sân.', 'Nín thở nhìn bác bắc thang là lúc hồi hộp nhất.'], ['Tan học, trời đổ mưa to. Một bà cụ đứng nép bên cổng, tay ôm rổ rau. Chị lớp năm chạy lại, che ô cho bà. Hai bà cháu đi chậm qua vũng nước. Vai chị ướt đẫm. Em nhìn theo, thấy lòng ấm hẳn.', 'Người kể chỉ đứng nhìn, nhưng vẫn nói được cảm nghĩ của mình.']],
meo: 'Kể nhanh đoạn đầu, chậm lại ở lúc hồi hộp nhất.', b: [
['Câu nào mở đầu câu chuyện?', ['Sáng nay, trước cổng trường, em gặp một chuyện lạ.', 'Cuối cùng, mọi người cùng cười.', 'Em vẫn nhớ mãi chuyện ấy.'], 'Có lúc nào, ở đâu và báo trước một chuyện.'],
['Câu nào là lúc hồi hộp nhất?', ['Quả bóng lăn sát vạch, cả sân lặng đi.', 'Hai đội ra sân.', 'Trận đấu bắt đầu lúc bốn giờ.'], 'Cả sân lặng đi vì hồi hộp.'],
['Câu nào nêu cảm nghĩ?', ['Em học được rằng giúp người chẳng cần đợi ai nhờ.', 'Bà cụ sang đường.', 'Đèn đỏ bật lên.'], 'Nói điều em nghĩ, em học được.'],
['Xếp câu nào sau “Bạn Mai làm rơi ví.”?', ['Em nhặt lên và gọi với theo.', 'Hôm ấy là thứ hai.', 'Từ đó hai đứa thân nhau.'], 'Rơi ví rồi mới nhặt và gọi. Thân nhau là chuyện sau cùng.'],
['Muốn câu kể nhanh, gấp gáp, chọn câu nào?', ['Em lao tới. Chụp lấy tay bé. Kéo lại.', 'Em từ từ đi tới gần chỗ em bé đang đứng chơi ở đó.', 'Em bé mặc áo vàng.'], 'Câu ngắn làm nhịp kể gấp gáp.'],
['Chi tiết nào nên bỏ khi kể chuyện cứu chim?', ['Hôm qua em ăn phở.', 'Chim run lẩy bẩy.', 'Bác bảo vệ bắc thang.'], 'Bữa phở không giúp gì cho câu chuyện.']],
de: 'Viết 6 đến 8 câu kể một chuyện con thấy tận mắt.', goi: ['hoa', 'cham', 'cau6', 'xuc'] });
HOC({ i: 'v3canh', l: 3, p: 'van', kb: 1, t: 'Nêu cảm xúc về cảnh đẹp', y: 'Đứng trước một cảnh đẹp, con chọn vài nét đẹp nhất để tả, rồi nói trong lòng mình có gì.',
mau: [['Cảnh gì, ở đâu? Hai, ba nét đẹp nhất? Em thấy thế nào? Em mong gì?', 'Không cần tả hết. Chọn nét đẹp nhất.'], ['Quê em có con sông nhỏ. Sáng sớm, sương phủ mặt nước như tấm khăn mỏng. Tiếng mái chèo khua nhè nhẹ. Đứng trên bờ, em chỉ muốn hít thật sâu. Em mong sông mãi trong như thế.', 'Hai nét đẹp là sương và tiếng mái chèo, rồi đến cảm xúc và điều mong ước.'], ['Đêm Trung thu, phố em sáng rực đèn lồng. Đèn cá chép quẫy đuôi, đèn ông sao quay tít. Tiếng trống lân làm ngực em rung theo. Em ngẩng nhìn trăng, thấy cả phố như một gia đình.', 'Tiếng trống làm ngực rung là cảm xúc nói bằng cơ thể.']],
meo: 'Ít nét mà đẹp. Tả cảnh rồi tả lòng mình.', b: [
['Câu nào tả cảnh?', ['Nắng rót mật xuống cánh đồng.', 'Em rất thích.', 'Em sẽ quay lại.'], 'Nắng, cánh đồng là cảnh.'],
['Câu nào nói cảm xúc trước biển?', ['Em dang tay, thấy mình nhẹ như cánh chim.', 'Biển có nhiều cát.', 'Nhà nghỉ ở gần biển.'], 'Thấy mình nhẹ như cánh chim là cảm xúc.'],
['Câu nào gợi tiếng động?', ['Suối reo róc rách bên tảng đá.', 'Suối ở trên núi.', 'Suối dài ba cây số.'], 'Róc rách là tiếng suối.'],
['Từ nào hợp tả mặt hồ lặng gió?', ['phẳng lặng', 'ồn ào', 'cay xè'], 'Không gió thì mặt hồ phẳng lặng.'],
['Câu kết nào có mong ước?', ['Em mong rừng thông luôn xanh để hè nào cũng được về.', 'Rừng thông có nhiều cây.', 'Em đi về lúc năm giờ.'], 'Có từ mong và lý do.'],
['Câu nào chung chung, nên viết lại?', ['Cảnh rất đẹp và rất đẹp.', 'Hoa cải vàng rực cả triền đê.', 'Mây trắng vắt ngang đỉnh núi.'], 'Chỉ khen đẹp mà không cho thấy đẹp thế nào.']],
de: 'Viết 6 đến 8 câu về một cảnh đẹp con đã thấy và cảm xúc của con.', goi: ['hoa', 'cham', 'cau6', 'xuc'] });
HOC({ i: 'v3nv', l: 3, p: 'van', kb: 1, t: 'Vì sao em thích nhân vật này', y: 'Nói thích một nhân vật thì phải kèm lý do, và lấy việc nhân vật làm để chứng minh.',
mau: [['Thích ai, trong truyện nào? Vì sao? Nhân vật đã làm gì? Em học được gì?', 'Lý do phải có việc làm đi kèm.'], ['Em thích cô Tấm trong truyện “Tấm Cám”. Tấm hiền lành và chăm chỉ. Ngày nào Tấm cũng dành cơm nuôi cá bống. Đọc đoạn mất bống, em thương Tấm quá. Em muốn sống tốt bụng như Tấm.', 'Dành cơm nuôi bống chứng minh Tấm hiền lành.'], ['Em thích chú Rùa trong truyện “Rùa và Thỏ”. Rùa chậm nhưng không bỏ cuộc. Thỏ ngủ quên, còn Rùa vẫn bước từng bước. Mỗi lần gặp bài khó, em lại nhớ đến Rùa.', 'Câu cuối nối nhân vật với chính mình.']],
meo: 'Thích ai, vì sao, việc nào chứng minh, em học gì.', b: [
['Câu nào nêu lý do?', ['Em thích Dế Mèn vì chú biết nhận lỗi.', 'Dế Mèn có càng to.', 'Em đọc truyện ở lớp.'], 'Sau chữ vì là lý do.'],
['Việc nào chứng minh Thạch Sanh dũng cảm?', ['Một mình đánh chằn tinh.', 'Ngồi dưới gốc đa.', 'Có một cây đàn.'], 'Đánh chằn tinh cần rất nhiều can đảm.'],
['Việc nào chứng minh cậu bé hiếu thảo?', ['Đi hái thuốc cho mẹ giữa đêm.', 'Chạy rất nhanh.', 'Có nhiều bạn.'], 'Hái thuốc cho mẹ là lòng hiếu thảo.'],
['Câu nào nói điều em học được?', ['Em học được cách không bỏ cuộc.', 'Truyện có tranh đẹp.', 'Rùa có mai.'], 'Có từ học được.'],
['Lý do nào thuyết phục hơn?', ['Vì Rùa cứ bước từng bước cho tới đích.', 'Vì Rùa là Rùa.', 'Vì em thích.'], 'Có việc làm cụ thể nên người nghe tin.'],
['Tên truyện được viết thế nào?', ['Đặt trong dấu ngoặc kép', 'Viết không có dấu gì', 'Đặt sau dấu chấm hỏi'], 'Tên truyện đặt trong ngoặc kép cho dễ nhận ra.']],
de: 'Viết 5 đến 7 câu về một nhân vật con thích, có lý do và một việc làm chứng minh.', goi: ['hoa', 'cham', 'cau4', 'lydo'] });
HOC({ i: 'v3thu', l: 3, p: 'van', kb: 1, t: 'Viết thư cho người ở xa', y: 'Lá thư giống như một cuộc trò chuyện trên giấy: chào, hỏi thăm, kể chuyện mình, rồi chúc.',
mau: [['Nơi và ngày viết. Lời chào. Hỏi thăm. Kể chuyện. Lời chúc. Ký tên.', 'Sáu phần theo đúng thứ tự của lá thư.'], ['Ông bà kính yêu! Dạo này chân ông còn đau không ạ? Cháu vừa được cô khen đọc bài to. Vườn nhà mình đã có ổi chưa bà? Cháu chúc ông bà luôn khoẻ. Cháu của ông bà, An.', 'Hỏi thăm rất cụ thể: chân ông, vườn ổi của bà.'], ['Tú thân mến! Trường mới của cậu có vui không? Từ ngày cậu chuyển đi, ghế bên cạnh tớ trống trơn. Hè này cậu về chơi nhé! Chúc cậu có nhiều bạn mới. Bạn cũ của cậu, Bình.', 'Chiếc ghế trống nói hộ nỗi nhớ bạn.']],
meo: 'Chào, hỏi thăm, kể chuyện mình, chúc, ký tên.', b: [
['Phần nào đứng đầu lá thư?', ['Nơi và ngày viết', 'Chữ ký', 'Lời chúc'], 'Người nhận cần biết thư viết khi nào, ở đâu.'],
['Lời chào nào hợp với ông bà?', ['Ông bà kính yêu!', 'Chào hai bạn!', 'Ê ông bà!'], 'Với ông bà phải kính trọng.'],
['Câu hỏi thăm nào chân thành nhất?', ['Bà đã đỡ ho chưa ạ?', 'Bà ơi, bà là bà.', 'Bà có quà không?'], 'Hỏi thăm sức khoẻ cụ thể.'],
['Câu nào là chuyện của người viết?', ['Cháu vừa tập bơi được một vòng.', 'Ông có khoẻ không ạ?', 'Cháu chúc ông vui.'], 'Kể việc của chính mình.'],
['Cuối thư viết cho bạn, chọn câu nào?', ['Bạn của cậu, Hà', 'Kính thư, học trò của cô', 'Cháu của ông bà'], 'Viết cho bạn thì ký là bạn.'],
['Câu nào nói nỗi nhớ mà không cần chữ nhớ?', ['Chiều nào cháu cũng ngó ra cổng xem ông về chưa.', 'Cháu nhớ ông.', 'Cháu nhớ ông lắm lắm.'], 'Việc ngó ra cổng đã nói lên nỗi nhớ.']],
de: 'Viết một lá thư ngắn cho người thân hoặc bạn ở xa.', goi: ['hoa', 'cham', 'cau6', 'thiep'] });
HOC({ i: 'v3tb', l: 3, p: 'van', kb: 1, t: 'Viết thông báo', y: 'Thông báo để nhiều người cùng biết một việc. Viết ngắn, đủ: việc gì, ai, khi nào, ở đâu, cần mang gì.',
mau: [['Việc gì? Dành cho ai? Khi nào? Ở đâu? Cần chuẩn bị gì? Ai thông báo?', 'Thiếu một ý là người đọc phải đi hỏi lại.'], ['THÔNG BÁO. Lớp 3A tập văn nghệ vào 4 giờ chiều thứ sáu, tại sân trường. Các bạn mang theo quạt giấy. Lớp trưởng: Mai.', 'Đọc một lần là biết hết việc cần làm.'], ['THÔNG BÁO. Câu lạc bộ đọc sách mời các bạn khối 3 đến đổi sách vào sáng thứ bảy, tại thư viện. Mỗi bạn mang một quyển đã đọc. Nhóm trưởng: Khoa.', 'Câu gọn, không tả dài, không kể chuyện.']],
meo: 'Việc gì, ai, khi nào, ở đâu, mang gì, ai báo.', b: [
['Thông báo này thiếu gì? “Lớp 3B đá bóng ở sân trường.”', ['Thời gian', 'Nơi chốn', 'Tên lớp'], 'Chưa cho biết đá bóng khi nào.'],
['Thông báo này thiếu gì? “Tập hát lúc 3 giờ chiều thứ năm.”', ['Nơi tập', 'Thời gian', 'Việc cần làm'], 'Chưa biết tập ở đâu.'],
['Câu nào hợp với thông báo?', ['Các bạn có mặt lúc 7 giờ sáng.', 'Buổi sáng ấy trời xanh thăm thẳm như mơ.', 'Tớ buồn ngủ quá.'], 'Thông báo cần rõ và gọn.'],
['Từ nào nên viết to ở đầu?', ['Thông báo', 'Tạm biệt', 'Ngày xưa'], 'Người đọc biết ngay đây là thông báo.'],
['Muốn mời cả khối 3, viết thế nào?', ['Kính mời các bạn khối 3', 'Mời Lan', 'Mời ai cũng được mà cũng không'], 'Nói rõ dành cho ai.'],
['Chi tiết nào KHÔNG cần trong thông báo?', ['Bữa sáng của lớp trưởng', 'Giờ bắt đầu', 'Đồ cần mang'], 'Bữa sáng của bạn không liên quan.']],
de: 'Viết một thông báo về một hoạt động của lớp con.', goi: ['hoa', 'cham', 'du5'] });
/* ===== LỚP 4 ===== */
HOC({ i: 'v4viec', l: 4, p: 'van', kb: 1, t: 'Bài văn thuật lại một sự việc', y: 'Thuật sự việc là kể đúng những gì đã diễn ra, theo thứ tự, có mở bài, thân bài, kết bài.',
mau: [['Mở bài: việc gì, khi nào, ở đâu. Thân bài: trước, trong, sau. Kết bài: ý nghĩa, cảm nghĩ.', 'Thân bài chia ba chặng thì không bao giờ rối.'], ['Sáng thứ bảy, lớp em trồng cây ở vườn trường. Trước hết, thầy chia nhóm và phát xẻng. Sau đó, nhóm em đào hố, đặt cây, lấp đất. Cuối cùng, cả lớp tưới nước và treo biển tên. Nhìn hàng cây non, em thấy sân trường như rộng thêm.', 'Có ba từ dẫn đường: trước hết, sau đó, cuối cùng.'], ['Tối qua, xóm em họp chợ quê gây quỹ cho bạn nghèo. Mới sáu giờ, các gian hàng đã đỏ đèn. Đông nhất là lúc bà Tư bán bánh khọt, dầu reo xèo xèo. Chín giờ, thùng quỹ đầy ắp. Ai về cũng cười, như vừa nhận quà.', 'Dẫn đường bằng giờ giấc cũng rất hay.']],
meo: 'Trước, trong, sau. Kể đúng thứ tự, dừng lâu ở lúc đáng nhớ.', b: [
['Câu nào thuộc phần mở bài?', ['Chủ nhật vừa rồi, trường em tổ chức hội khoẻ.', 'Tiếp đến là phần kéo co.', 'Em mong năm sau lại được dự.'], 'Nêu việc gì, khi nào.'],
['Câu nào thuộc phần kết bài?', ['Buổi ấy giúp em hiểu thế nào là đồng đội.', 'Tiếng còi vang lên.', 'Đội em mặc áo xanh.'], 'Nêu ý nghĩa của sự việc.'],
['Thứ tự nào đúng?', ['Chia nhóm, đào hố, tưới nước', 'Tưới nước, đào hố, chia nhóm', 'Đào hố, chia nhóm, tưới nước'], 'Chia nhóm trước, trồng xong mới tưới.'],
['Từ nào KHÔNG phải từ dẫn đường thời gian?', ['xanh biếc', 'sau đó', 'tiếp theo'], 'Xanh biếc là từ chỉ màu.'],
['Câu nào ghi lại lúc đáng nhớ nhất?', ['Sợi dây nhích từng chút, cả đội gồng mình hô vang.', 'Sợi dây dài mười mét.', 'Thầy mang dây ra.'], 'Có hành động và không khí căng thẳng.'],
['Khi thuật sự việc, điều nào nên tránh?', ['Bịa thêm việc không có', 'Nêu thời gian', 'Nêu cảm nghĩ'], 'Thuật sự việc phải đúng với điều đã xảy ra.']],
de: 'Viết bài văn thuật lại một buổi hoạt động con đã tham gia.', goi: ['hoa', 'cham', 'cau6', 'noi'] });
HOC({ i: 'v4vat', l: 4, p: 'van', kb: 1, t: 'Bài văn tả con vật', y: 'Tả con vật, con nhớ hai phần lớn: hình dáng, rồi thói quen và hoạt động. Phần sau mới làm con vật sống dậy.',
mau: [['Mở bài: con gì, của ai. Thân bài: hình dáng; hoạt động, thói quen. Kết bài: tình cảm.', 'Phần hoạt động nên dài hơn phần hình dáng.'], ['Con Vện nhà em có bộ lông vàng sậm như rơm phơi. Hai tai lúc nào cũng vểnh lên nghe ngóng. Nghe tiếng xe của bố, nó phóng ra cổng, đuôi quay tít như chong chóng.', 'Đuôi quay tít như chong chóng cho thấy Vện đang mừng.'], ['Chú gà trống bước đi khoan thai như một ông tướng. Mào chú đỏ chót. Sáng sớm, chú rướn cổ, vỗ cánh phành phạch rồi mới cất tiếng gáy.', 'Tả đúng thứ tự: rướn cổ, vỗ cánh, rồi gáy. Người viết đã nhìn rất kĩ.']],
meo: 'Hình dáng ngắn thôi, thói quen tả thật kĩ.', b: [
['Câu nào tả hoạt động?', ['Mèo rình chuột, mình ép sát đất.', 'Mèo có lông tam thể.', 'Mắt mèo màu xanh.'], 'Rình, ép sát đất là hoạt động.'],
['Câu nào tả hình dáng?', ['Đôi sừng trâu cong như vành trăng khuyết.', 'Trâu nhai cỏ rào rạo.', 'Trâu lững thững về chuồng.'], 'Đôi sừng cong là hình dáng.'],
['Từ nào hợp tả bước đi của vịt?', ['lạch bạch', 'thoăn thoắt', 'vun vút'], 'Vịt đi chậm và nặng nề, lạch bạch.'],
['Câu nào cho thấy người viết quan sát kĩ?', ['Trước khi nằm, nó xoay ba vòng rồi mới cuộn tròn.', 'Nó hay nằm.', 'Nó là con chó.'], 'Xoay ba vòng là chi tiết chỉ người nhìn kĩ mới thấy.'],
['Câu nào mở bài gián tiếp?', ['Ngày sinh nhật, em nhận được món quà biết kêu meo meo.', 'Nhà em có một con mèo.', 'Em tả con mèo.'], 'Dẫn từ món quà rồi mới đến con mèo.'],
['Kết bài nào có tình cảm?', ['Mỗi khi đi xa, em lại nhớ tiếng gáy của chú.', 'Con gà nặng hai cân.', 'Gà ăn thóc.'], 'Nỗi nhớ là tình cảm.']],
de: 'Viết bài văn tả một con vật con đã ngắm thật kĩ.', goi: ['hoa', 'cham', 'cau6', 'nhu'] });
HOC({ i: 'v4cay', l: 4, p: 'van', kb: 1, t: 'Bài văn tả cây cối', y: 'Có hai cách tả cây: tả từng bộ phận, hoặc tả cây đổi thay theo mùa. Con chọn một cách rồi đi đến cùng.',
mau: [['Cách một: gốc, thân, cành, lá, hoa, quả. Cách hai: xuân, hạ, thu, đông.', 'Đừng trộn hai cách, bài sẽ rối.'], ['Từ xa, cây bàng như chiếc ô xanh ba tầng. Lại gần, gốc cây sần sùi, rễ nổi như những con rắn trườn. Lá to bằng bàn tay bố, xếp lớp che kín nắng.', 'Tả từng bộ phận, từ xa đến gần.'], ['Đông đến, cây bàng trơ cành gầy guộc. Xuân sang, chồi non bật ra như những ngọn nến xanh. Hạ về, tán lá rợp cả góc sân. Cuối thu, lá chuyển màu đỏ như đồng hun.', 'Tả một cây qua bốn mùa.']],
meo: 'Chọn một cách: từng bộ phận, hoặc từng mùa.', b: [
['Đoạn “Gốc to, thân thẳng, cành xoè rộng” tả theo cách nào?', ['Từng bộ phận', 'Từng mùa', 'Từng con vật'], 'Gốc, thân, cành là các bộ phận.'],
['Câu nào tả cây theo mùa?', ['Hạ về, phượng cháy đỏ cả góc trời.', 'Thân phượng xù xì.', 'Lá phượng nhỏ li ti.'], 'Hạ về là chỉ mùa.'],
['Từ nào hợp tả vỏ cây già?', ['sần sùi', 'mịn màng', 'trong vắt'], 'Vỏ cây già thường sần sùi.'],
['Câu nào nói lợi ích của cây?', ['Trưa hè, tán cây che mát cho cả lớp.', 'Hoa có năm cánh.', 'Lá rụng đầy sân.'], 'Che mát là lợi ích.'],
['So sánh nào hợp với quả gấc chín?', ['như những mặt trời nhỏ', 'như cục than', 'như lá non'], 'Gấc chín tròn và đỏ cam.'],
['Khi tả từ xa đến gần, câu nào viết trước?', ['Nhìn từ đầu ngõ, cây như một đám mây xanh.', 'Sờ vào thân, thấy nhám tay.', 'Ghé sát, ngửi thấy mùi nhựa.'], 'Đầu ngõ là nhìn từ xa.']],
de: 'Viết bài văn tả một cây con thích, theo bộ phận hoặc theo mùa.', goi: ['hoa', 'cham', 'cau6', 'nhu'] });
HOC({ i: 'v4chuyen', l: 4, p: 'van', kb: 1, t: 'Kể lại câu chuyện đã đọc', y: 'Kể lại không phải là chép lại. Con nhớ các việc chính, rồi kể bằng lời của mình.',
mau: [['Mở bài: tên truyện, vì sao em kể. Thân bài: mở đầu, chuyện rắc rối, cách giải quyết. Kết bài: điều em nghĩ.', 'Tìm ra chuyện rắc rối là tìm ra trái tim của truyện.'], ['Truyện “Cây khế” kể về hai anh em. Người anh tham lam chỉ chia cho em một cây khế. Chim lạ đến ăn, hẹn trả vàng, dặn may túi ba gang. Em làm đúng lời nên sung sướng. Anh may túi quá to, nặng quá nên rơi xuống biển.', 'Năm câu mà đủ các việc chính.'], ['Nhìn chiếc túi mười hai gang của người anh, em hồi hộp: chim nhỏ thế kia, chở sao nổi? Quả nhiên, giữa biển, đôi cánh chao nghiêng.', 'Khi kể, con được thêm suy nghĩ của mình, nhưng không đổi việc chính.']],
meo: 'Nhớ việc chính, kể bằng lời mình, không đổi cốt truyện.', b: [
['Trong truyện “Cây khế”, chim dặn may túi mấy gang?', ['Ba gang', 'Mười hai gang', 'Một gang'], 'Chim dặn may túi ba gang mang đi mà đựng.'],
['Đâu là chuyện rắc rối trong truyện “Tấm Cám”?', ['Tấm không được đi xem hội', 'Tấm có tên là Tấm', 'Ngày xưa có một làng'], 'Rắc rối làm người đọc muốn biết chuyện tiếp theo.'],
['Khi kể lại, việc nào được làm?', ['Thêm lời tả bằng ý của mình', 'Đổi kẻ ác thành người tốt', 'Bỏ hẳn đoạn kết'], 'Được thêm lời tả, không được đổi cốt truyện.'],
['Câu nào mở bài hợp nhất?', ['Bà hay kể em nghe truyện “Cây khế”, và em thích nhất truyện ấy.', 'Thế là hết chuyện.', 'Người anh rơi xuống biển.'], 'Có tên truyện và lý do kể.'],
['Câu nào kết bài hợp nhất?', ['Truyện nhắc em: tham quá thì mất cả những gì đang có.', 'Chim bay đến.', 'Ngày xửa ngày xưa.'], 'Nêu bài học rút ra.'],
['Câu tục ngữ nào hợp với người anh trong “Cây khế”?', ['Tham thì thâm', 'Uống nước nhớ nguồn', 'Có chí thì nên'], 'Người anh tham nên chịu thiệt.']],
de: 'Kể lại bằng lời của con một câu chuyện con đã đọc hoặc đã nghe.', goi: ['hoa', 'cham', 'cau6', 'loiminh'] });
HOC({ i: 'v4huong', l: 4, p: 'van', kb: 1, t: 'Viết hướng dẫn các bước', y: 'Hướng dẫn hay là đọc xong làm được ngay. Mỗi bước một việc, bắt đầu bằng một động từ.',
mau: [['Tên việc. Cần chuẩn bị gì. Các bước theo thứ tự. Lưu ý.', 'Chuẩn bị đủ đồ rồi mới bắt tay làm.'], ['Gieo hạt đậu. Chuẩn bị: cốc, bông ẩm, hạt đậu. Bước 1: Lót bông vào cốc. Bước 2: Đặt hạt lên bông. Bước 3: Nhỏ nước mỗi sáng. Lưu ý: đừng để ngập nước.', 'Mỗi bước mở đầu bằng một động từ: lót, đặt, nhỏ.'], ['Pha nước chanh. Bước 1: Hoà hai thìa đường với nước ấm. Bước 2: Vắt nửa quả chanh. Bước 3: Khuấy đều, thả đá. Lưu ý: nhờ người lớn cắt chanh giúp.', 'Có số lượng rõ ràng và lưu ý an toàn.']],
meo: 'Mỗi bước một việc, mở đầu bằng động từ.', b: [
['Bước nào viết rõ nhất?', ['Gấp đôi tờ giấy theo chiều dọc.', 'Làm với tờ giấy.', 'Giấy thì đẹp.'], 'Có động từ gấp và nói rõ gấp thế nào.'],
['Thứ tự nào đúng khi trồng cây?', ['Đào hố, đặt cây, lấp đất', 'Lấp đất, đặt cây, đào hố', 'Đặt cây, đào hố, lấp đất'], 'Phải có hố rồi mới đặt cây.'],
['Câu nào là lưu ý an toàn?', ['Nhờ người lớn bật bếp giúp.', 'Khuấy đều tay.', 'Rót ra cốc.'], 'Bếp nóng nên cần người lớn.'],
['Chữ nào là động từ mở đầu bước?', ['Rửa', 'Quả', 'Đẹp'], 'Rửa là việc cần làm.'],
['Bước nào thiếu số lượng?', ['Cho đường vào nước.', 'Cho hai thìa đường vào nước.', 'Cho một thìa muối vào bát.'], 'Không biết cho bao nhiêu đường.'],
['Phần nào nên viết trước các bước?', ['Những thứ cần chuẩn bị', 'Lời tạm biệt', 'Cảm nghĩ'], 'Đủ đồ rồi mới làm.']],
de: 'Viết hướng dẫn một việc con làm thành thạo, có chuẩn bị, các bước và lưu ý.', goi: ['hoa', 'cham', 'buoc'] });
/* ===== LỚP 5 ===== */
HOC({ i: 'v5nguoi', l: 5, p: 'van', kb: 1, t: 'Bài văn tả người', y: 'Tả người không phải là lập danh sách mắt, mũi, tóc. Con chọn một nét riêng, rồi cho người ấy hành động.',
mau: [['Mở bài: ai, quan hệ với em. Thân bài: một, hai nét ngoại hình riêng; tính tình qua việc làm. Kết bài: tình cảm.', 'Tính tình phải thấy qua việc làm.'], ['Bác Năm sửa xe có đôi bàn tay đen màu dầu, kẽ móng rửa mãi không trắng. Thấy tôi dắt xe thủng lốp, bác bỏ bát cơm đang ăn dở. Vá xong, bác xua tay: “Cầm tiền mua kẹo đi cháu!”', 'Không cần viết bác tốt bụng. Việc bác làm đã nói thay.'], ['Mẹ tôi có vết chai nhỏ ở ngón trỏ, chỗ tì cây kim. Tối tối, dưới ánh đèn vàng, mẹ nheo mắt xâu chỉ. Sợi chỉ run run, trượt ra ngoài. Mẹ cười: “Mắt mẹ đình công rồi.”', 'Một vết chai và một câu nói đùa làm người mẹ hiện ra rất thật.']],
meo: 'Một nét riêng, một việc làm, một lời nói.', b: [
['Câu nào tả nét riêng?', ['Ông có nốt ruồi son ngay đuôi mắt, cười là nó nhảy lên.', 'Ông có hai mắt.', 'Ông em già.'], 'Nốt ruồi nhảy lên khi cười là nét chỉ ông có.'],
['Việc nào cho thấy cô giáo kiên nhẫn?', ['Cô cầm tay từng bạn, viết lại nét móc đến lần thứ mười.', 'Cô mặc áo dài.', 'Cô vào lớp lúc bảy giờ.'], 'Viết lại đến lần thứ mười là kiên nhẫn.'],
['Lời nói nào hợp với người vui tính?', ['“Áo này rộng để dành chỗ cho bánh chưng đấy!”', '“Mấy giờ rồi?”', '“Đóng cửa lại.”'], 'Câu nói đùa cho thấy tính vui.'],
['Câu nào chỉ liệt kê, nên viết lại?', ['Chị có mắt, mũi, miệng và tóc đen.', 'Tóc chị buộc vội bằng cây bút chì.', 'Chị đi nhanh, dép quẹt lẹp xẹp.'], 'Ai cũng có mắt, mũi, miệng.'],
['Thành ngữ nào hợp với người thợ khéo tay?', ['Khéo tay hay làm', 'Nhanh như cắt', 'Chậm như rùa'], 'Khéo léo và chăm chỉ.'],
['Kết bài nào mở rộng?', ['Sau này đi đâu, tôi cũng nhớ mùi dầu máy trên đôi tay ấy.', 'Bác sửa xe xong.', 'Đó là bác Năm.'], 'Mở ra tương lai và nêu tình cảm.']],
de: 'Viết bài văn tả một người, có một nét riêng, một việc làm và một lời nói.', goi: ['hoa', 'cham', 'cau8', 'net'] });
HOC({ i: 'v5canh', l: 5, p: 'van', kb: 1, t: 'Bài văn tả phong cảnh', y: 'Tả cảnh cần một chỗ đứng và một thứ tự: từ xa đến gần, từ cao xuống thấp, hoặc từ sớm đến khuya.',
mau: [['Mở bài: cảnh gì, ở đâu. Thân bài: tả theo không gian hoặc thời gian. Kết bài: tình cảm, suy nghĩ.', 'Chọn thứ tự trước khi viết câu đầu tiên.'], ['Đứng trên đê nhìn xuống, làng tôi như một con thuyền xanh neo giữa đồng. Gần hơn, khói bếp bay là là trên mái ngói. Dưới chân đê, đàn trâu gặm cỏ, đuôi phe phẩy.', 'Theo không gian: từ xa, đến gần, rồi ngay dưới chân.'], ['Tinh mơ, biển còn ngái ngủ, sóng vỗ khe khẽ. Mặt trời nhô lên, nước bừng sáng như dát vàng. Chiều xuống, biển sẫm lại, chỉ còn đèn thuyền nhấp nháy.', 'Theo thời gian: tinh mơ, sáng, chiều.']],
meo: 'Chọn chỗ đứng, chọn thứ tự, chọn nét đẹp nhất.', b: [
['“Tinh mơ, trưa, chiều tối” là thứ tự gì?', ['Thời gian', 'Không gian', 'Âm thanh'], 'Đó là các lúc trong ngày.'],
['“Trên đỉnh núi, lưng núi, chân núi” là thứ tự gì?', ['Không gian, từ cao xuống thấp', 'Thời gian', 'Từ gần đến xa'], 'Đỉnh cao nhất, chân thấp nhất.'],
['Câu nào vừa tả cảnh vừa có nhân hoá?', ['Dòng sông uốn mình ôm lấy làng.', 'Sông dài mười cây số.', 'Sông có nước.'], 'Uốn mình, ôm là việc của người.'],
['Câu nào có âm thanh trong cảnh tĩnh?', ['Chỉ còn tiếng cá đớp mồi lách tách.', 'Ao rộng và sâu.', 'Nước ao màu xanh.'], 'Tiếng nhỏ mà nghe rõ thì cảnh rất yên.'],
['Đang tả từ xa đến gần, câu nào viết sau cùng?', ['Dưới chân tôi, cỏ ướt đẫm sương.', 'Phía chân trời, núi mờ xanh.', 'Giữa đồng, con đường trắng chạy qua.'], 'Dưới chân là gần nhất.'],
['Câu ca dao nào hợp đưa vào bài tả cánh đồng?', ['Đứng bên ni đồng, ngó bên tê đồng, mênh mông bát ngát', 'Công cha như núi Thái Sơn', 'Khôn ngoan đối đáp người ngoài'], 'Câu này tả cánh đồng rộng mênh mông.']],
de: 'Viết bài văn tả một cảnh con yêu, theo một thứ tự rõ ràng.', goi: ['hoa', 'cham', 'cau8', 'nhu'] });
HOC({ i: 'v5ke', l: 5, p: 'van', kb: 1, t: 'Kể chuyện sáng tạo', y: 'Một truyện cũ có thể mới tinh nếu con đổi người kể, thêm lời thoại, hoặc viết một cái kết khác.',
mau: [['Ba cách: đóng vai nhân vật để kể; thêm tả và lời thoại; viết đoạn kết mới.', 'Mỗi lần chỉ dùng một cách cho chắc tay.'], ['Tôi là Thỏ. Vâng, chính con thỏ ngủ quên ấy. Hôm đó nắng ấm quá, tôi nghĩ: chợp mắt một tí thôi mà! Khi mở mắt, tôi thấy mai rùa đã lấp lánh ở vạch đích.', 'Đóng vai Thỏ: xưng tôi và kể điều chỉ Thỏ mới biết.'], ['Từ đó, năm nào Thỏ cũng rủ Rùa thi lại. Nhưng lần này họ chạy tiếp sức. Trên cạn, Thỏ cõng Rùa. Dưới sông, Rùa cõng Thỏ. Chẳng ai còn nhớ ai thắng.', 'Đoạn kết mới, vẫn hợp với tính của hai bạn.']],
meo: 'Đổi người kể, thêm lời thoại, hoặc viết kết mới.', b: [
['Đóng vai Cám để kể, xưng hô thế nào?', ['Tôi', 'Cô ấy', 'Các bạn ấy'], 'Đóng vai thì xưng tôi.'],
['Câu nào là lời kể của Rùa?', ['Mai tôi nặng, nhưng chân tôi chưa từng dừng lại.', 'Rùa bò rất chậm.', 'Thỏ chạy trước.'], 'Rùa xưng tôi, kể về mai và chân của mình.'],
['Câu nào thêm lời thoại đúng cách?', ['Rùa thở hổn hển: “Tôi sắp tới rồi!”', 'Rùa nói là Rùa tới.', 'Rùa Thỏ đích.'], 'Có dấu hai chấm và ngoặc kép.'],
['Cái kết mới nào hợp với truyện “Rùa và Thỏ”?', ['Thỏ xin lỗi và nhờ Rùa dạy cách kiên trì.', 'Rùa bỗng thành máy bay.', 'Trời mưa rồi hết.'], 'Hợp với tính nhân vật và bài học của truyện.'],
['Chi tiết nào giúp truyện hồi hộp hơn?', ['Chỉ còn ba bước nữa, Thỏ bỗng trở mình.', 'Đường đua dài.', 'Hôm đó thứ ba.'], 'Người đọc lo Thỏ thức dậy.'],
['Khi kể sáng tạo, điều nào nên giữ?', ['Tính nết chính của nhân vật', 'Từng chữ của bản cũ', 'Số trang của truyện'], 'Giữ tính nết thì nhân vật vẫn là chính mình.']],
de: 'Chọn một truyện con biết. Đóng vai một nhân vật để kể, hoặc viết một cái kết mới.', goi: ['hoa', 'cham', 'cau8', 'thoai'] });
HOC({ i: 'v5yk', l: 5, p: 'van', kb: 1, t: 'Nêu ý kiến của mình', y: 'Muốn người khác nghe theo, con nói rõ mình tán thành hay phản đối, rồi đưa lý do và ví dụ.',
mau: [['Ý kiến. Lý do một, ví dụ. Lý do hai, ví dụ. Khẳng định lại.', 'Mỗi lý do đi kèm một ví dụ thật.'], ['Em tán thành việc đi bộ đến trường. Trước hết, đi bộ giúp cơ thể khoẻ. Từ ngày đi bộ, em ít bị ốm hẳn. Hơn nữa, cổng trường bớt tắc và bớt khói xe. Vì vậy, bạn nào nhà gần nên thử đi bộ.', 'Hai lý do, mỗi lý do có một điều nhìn thấy được.'], ['Em không đồng ý với việc xem điện thoại khi ăn. Bữa cơm là lúc cả nhà hỏi han nhau. Hôm nhà em cất điện thoại, bà kể chuyện ngày bé, ai cũng cười. Em mong mỗi nhà có một chiếc hộp nhỏ để cất điện thoại.', 'Phản đối mà vẫn lịch sự, và đưa ra một cách làm.']],
meo: 'Ý kiến, lý do, ví dụ, khẳng định lại.', b: [
['Câu nào nêu ý kiến rõ ràng?', ['Em tán thành việc đọc sách mười phút mỗi tối.', 'Sách có nhiều trang.', 'Có khi đọc, có khi không.'], 'Có từ tán thành và nói rõ việc gì.'],
['Đâu là lý do?', ['Vì cây xanh làm sân trường mát hơn.', 'Em nghĩ nên trồng cây.', 'Cây ở kia.'], 'Có từ vì và nêu lợi ích.'],
['Ví dụ nào mạnh nhất?', ['Lớp em trồng năm chậu cây, trưa đỡ nóng hẳn.', 'Ai cũng biết cây tốt.', 'Cây thì xanh.'], 'Việc thật, có số lượng, nên đáng tin.'],
['Từ nào dùng để thêm lý do thứ hai?', ['Hơn nữa', 'Tuy nhiên', 'Ngày xưa'], 'Hơn nữa là thêm một ý cùng hướng.'],
['Câu phản đối nào lịch sự?', ['Em hiểu ý bạn, nhưng em nghĩ khác vì ba lẽ sau.', 'Bạn sai rồi.', 'Nói thế mà cũng nói.'], 'Tôn trọng người khác rồi mới nêu ý mình.'],
['Câu nào hợp để kết đoạn nêu ý kiến?', ['Vì vậy, em tin rằng mỗi lớp nên có một tủ sách.', 'Trước hết, sách rất rẻ.', 'Ví dụ như lớp em.'], 'Vì vậy dùng để khẳng định lại.']],
de: 'Con tán thành hay phản đối việc cho học sinh mang đồ chơi đến lớp? Viết đoạn văn nêu ý kiến.', goi: ['hoa', 'cham', 'lydo', 'cau6'] });
HOC({ i: 'v5sach', l: 5, p: 'van', kb: 1, t: 'Giới thiệu một cuốn sách', y: 'Giới thiệu sách là mời người khác mở trang đầu tiên. Con kể vừa đủ để tò mò, đừng kể hết.',
mau: [['Tên sách, tác giả. Sách nói về gì. Điều em thích nhất. Lời mời.', 'Giữ bí mật cái kết.'], ['“Dế Mèn phiêu lưu ký” của nhà văn Tô Hoài kể về một chú dế kiêu căng bước ra khỏi cửa hang. Vì một trò đùa dại, chú mất đi người bạn hàng xóm. Từ đó, chú đi khắp nơi để học cách sống. Chú gặp những ai? Bạn mở sách ra nhé!', 'Kết bằng câu hỏi làm người đọc muốn tìm sách.'], ['Có cuốn sách nào làm bạn vừa cười vừa rưng rưng không? Với em, đó là tập truyện bà để lại, giấy đã ố vàng. Em thích nhất truyện về cây khế. Đọc xong, em chia cho em gái nửa cái bánh.', 'Mở đầu bằng câu hỏi, và cho thấy sách làm mình thay đổi.']],
meo: 'Tên, tác giả, nói về gì, thích nhất điều gì, lời mời.', b: [
['Câu nào khiến người nghe tò mò?', ['Điều gì chờ cậu bé sau cánh cửa ấy?', 'Sách dày một trăm trang.', 'Cuối cùng cậu bé về nhà.'], 'Câu hỏi để ngỏ làm ta muốn biết tiếp.'],
['Thông tin nào cần có?', ['Tên sách và tác giả', 'Giá của cái bàn', 'Bữa sáng của em'], 'Có tên và tác giả thì mới tìm được sách.'],
['Câu nào KHÔNG nên viết vì lộ hết truyện?', ['Cuối truyện, hoá ra người lạ chính là cha cậu bé.', 'Sách kể về một chuyến đi.', 'Em thích nhân vật người lái đò.'], 'Lộ cái kết thì người khác hết tò mò.'],
['Ai viết “Dế Mèn phiêu lưu ký”?', ['Tô Hoài', 'Trần Đăng Khoa', 'Nguyễn Du'], 'Nhà văn Tô Hoài viết truyện này.'],
['Câu nào nói sách đã thay đổi mình?', ['Đọc xong, em không còn sợ nói lời xin lỗi.', 'Sách có bìa xanh.', 'Em mượn sách ở thư viện.'], 'Cho thấy mình đã khác trước.'],
['Lời mời nào hấp dẫn nhất?', ['Bạn thử đọc trang đầu xem có dừng lại được không nhé!', 'Đọc đi.', 'Hết.'], 'Lời mời vui, có thử thách.']],
de: 'Viết bài giới thiệu một cuốn sách hoặc truyện con thích, đừng kể hết cái kết.', goi: ['hoa', 'cham', 'cau6', 'moi'] });
/* ===== ĐỌC HIỂU ===== */
HOC({ i: 'd1gio', l: 1, p: 'doc', t: 'Chiếc ô của Thỏ', y: 'Thầy đọc trước, con nghe và chỉ tay theo. Rồi mình cùng tìm câu trả lời trong bài.', doan: ['Chiếc ô của Thỏ', 'Trời mưa to. Thỏ có một chiếc ô đỏ. Thỏ thấy Nhím ướt lướt thướt. Thỏ gọi: “Nhím ơi, vào đây với tớ!” Hai bạn đi chung một ô. Ô hơi chật nhưng rất vui.'],
mau: [['Thỏ có một chiếc ô đỏ.', 'Hỏi ô màu gì, con tìm chữ đỏ ngay trong câu này.'], ['Ô hơi chật nhưng rất vui.', 'Hỏi vì sao vui, con nghĩ thêm: vì có bạn đi cùng.']],
meo: 'Đọc câu hỏi, rồi tìm câu trả lời ở trong bài.', b: [
['Trời hôm ấy thế nào?', ['Mưa to', 'Nắng to', 'Có tuyết'], 'Câu đầu tiên viết: Trời mưa to.'],
['Chiếc ô của Thỏ màu gì?', ['Màu đỏ', 'Màu xanh', 'Màu vàng'], 'Thỏ có một chiếc ô đỏ.'],
['Ai bị ướt?', ['Nhím', 'Thỏ', 'Gấu'], 'Thỏ thấy Nhím ướt lướt thướt.'],
['Thỏ đã làm gì?', ['Gọi Nhím vào che chung ô', 'Chạy về nhà', 'Cho Nhím cái áo'], 'Thỏ gọi Nhím vào đây với tớ.'],
['Vì sao ô chật mà vẫn vui?', ['Vì hai bạn được đi cùng nhau', 'Vì ô rất to', 'Vì trời tạnh'], 'Có bạn bên cạnh thì vui.'],
['Thỏ là người bạn thế nào?', ['Tốt bụng', 'Lười biếng', 'Hay khóc'], 'Thỏ biết giúp bạn.']] });
HOC({ i: 'd1trong', l: 1, p: 'doc', t: 'Bài thơ Cái trống', y: 'Đây là một bài thơ. Đọc thơ, con nghe xem tiếng nào vần với nhau.', doan: ['Cái trống', 'Trống nằm im cả mùa hè / Bụng tròn, da căng, buồn ghê! / Sáng nay thấy bạn lại về / Trống reo tùng tùng: Vui quá!'],
mau: [['Trống nằm im cả mùa hè.', 'Mùa hè học sinh nghỉ học, nên không ai đánh trống.'], ['Trống reo tùng tùng.', 'Trống được tả như một bạn nhỏ biết reo vui.']],
meo: 'Đọc thơ chậm, nghỉ ở cuối mỗi dòng.', b: [
['Trống nằm im vào mùa nào?', ['Mùa hè', 'Mùa xuân', 'Mùa đông'], 'Dòng đầu viết: cả mùa hè.'],
['Vì sao trống buồn?', ['Vì vắng các bạn học sinh', 'Vì bị rách', 'Vì trời mưa'], 'Hè đến, các bạn nghỉ học.'],
['Tiếng trống kêu thế nào?', ['Tùng tùng', 'Leng keng', 'Meo meo'], 'Trống reo tùng tùng.'],
['Bụng của trống thế nào?', ['Tròn', 'Vuông', 'Nhọn'], 'Bài thơ viết: bụng tròn.'],
['Tiếng nào vần với “về”?', ['hè', 'tròn', 'vui'], 'Hè và về nghe gần giống nhau ở cuối.'],
['Sáng nay trống vui vì sao?', ['Vì các bạn trở lại trường', 'Vì được sơn mới', 'Vì được ngủ'], 'Thấy bạn lại về nên trống vui.']] });
HOC({ i: 'd2hat', l: 2, p: 'doc', t: 'Hạt thóc và viên sỏi', y: 'Truyện nào cũng có nhân vật. Đọc xong, con hỏi: ai, làm gì, và rồi sao nữa.', doan: ['Hạt thóc và viên sỏi', 'Hạt thóc và viên sỏi nằm cạnh nhau trên bờ ruộng. Sỏi khoe: “Tớ cứng cáp, chẳng bao giờ thay đổi. Còn cậu bé tí, gặp mưa là nứt cả vỏ.” Thóc im lặng. Đêm ấy trời mưa. Thóc nứt vỏ thật, đau lắm. Nhưng sáng ra, từ chỗ nứt nhú lên một mầm xanh. Mùa sau, Thóc thành cả một bông lúa vàng. Sỏi vẫn nằm đó, nhìn lên và lặng im.'],
mau: [['Sỏi khoe: “Tớ cứng cáp, chẳng bao giờ thay đổi.”', 'Chữ khoe cho biết Sỏi đang tự hào về mình.'], ['Nhưng sáng ra, từ chỗ nứt nhú lên một mầm xanh.', 'Chữ nhưng báo rằng chuyện đổi chiều: nứt vỏ hoá ra lại tốt.']],
meo: 'Để ý chữ nhưng: sau chữ ấy thường là điều quan trọng.', b: [
['Truyện có những nhân vật nào?', ['Hạt thóc và viên sỏi', 'Hạt thóc và con gà', 'Viên sỏi và bác nông dân'], 'Câu đầu cho biết hai nhân vật.'],
['Sỏi khoe điều gì?', ['Mình cứng cáp, không thay đổi', 'Mình biết bay', 'Mình có vỏ vàng'], 'Đọc lại lời nói trong ngoặc kép của Sỏi.'],
['Chuyện gì xảy ra với Thóc trong đêm mưa?', ['Thóc nứt vỏ', 'Thóc trôi ra sông', 'Thóc bị chim ăn'], 'Thóc nứt vỏ thật, đau lắm.'],
['Từ chỗ nứt mọc lên cái gì?', ['Một mầm xanh', 'Một bông hoa đỏ', 'Một viên sỏi'], 'Nhú lên một mầm xanh.'],
['Vì sao cuối truyện Sỏi lặng im?', ['Vì thấy mình không lớn lên như Thóc', 'Vì Sỏi buồn ngủ', 'Vì trời tối'], 'Sỏi từng khoe không thay đổi, giờ thấy Thóc đã thành bông lúa.'],
['Truyện nhắc ta điều gì?', ['Chịu khó thay đổi thì mới lớn lên', 'Đừng ra ngoài khi mưa', 'Nên khoe thật to'], 'Thóc đau một chút rồi thành bông lúa.']] });
HOC({ i: 'd2cho', l: 2, p: 'doc', t: 'Phiên chợ quê bà', y: 'Bài này tả một nơi. Vừa đọc, con vừa tưởng tượng mình đang đi trong đó.', doan: ['Phiên chợ quê bà', 'Chợ quê bà họp từ lúc gà gáy. Người gánh rau, người xách gà, ai cũng gọi nhau ríu rít. Rau còn đọng sương, xanh mướt. Góc chợ, bà cụ bán bánh đa đang quạt than, mùi vừng thơm nức. Em bám áo bà, mắt nhìn không kịp. Bà mua cho em một con tò he hình con gà. Mặt trời lên, chợ tan. Chỉ còn mùi bánh đa theo em về tận ngõ.'],
mau: [['Rau còn đọng sương, xanh mướt.', 'Đọng sương cho biết rau mới hái, rất tươi.'], ['Chỉ còn mùi bánh đa theo em về tận ngõ.', 'Mùi thơm được tả như biết đi theo. Bạn nhỏ còn nhớ chợ mãi.']],
meo: 'Vừa đọc vừa tưởng tượng: thấy gì, nghe gì, ngửi gì.', b: [
['Chợ họp từ lúc nào?', ['Lúc gà gáy', 'Buổi trưa', 'Buổi tối'], 'Câu đầu viết: từ lúc gà gáy.'],
['Bà cụ ở góc chợ bán gì?', ['Bánh đa', 'Tò he', 'Rau'], 'Bà cụ bán bánh đa đang quạt than.'],
['“Mắt nhìn không kịp” nghĩa là gì?', ['Chợ có quá nhiều thứ hay', 'Mắt bạn bị đau', 'Trời tối quá'], 'Nhiều thứ quá nên nhìn không hết.'],
['Bà mua cho bạn nhỏ cái gì?', ['Tò he hình con gà', 'Một con gà thật', 'Một bó rau'], 'Tò he là đồ chơi nặn bằng bột.'],
['Từ nào tả tiếng người gọi nhau?', ['ríu rít', 'xanh mướt', 'thơm nức'], 'Ríu rít tả tiếng nói cười.'],
['Bạn nhỏ thấy phiên chợ thế nào?', ['Rất thích, nhớ mãi', 'Rất chán', 'Rất sợ'], 'Về tận ngõ vẫn nhớ mùi bánh đa.']] });
HOC({ i: 'd3den', l: 3, p: 'doc', t: 'Ngọn đèn của chú Đom Đóm', y: 'Lần này con tìm cả điều không viết ra, tức là điều phải tự suy ra từ việc nhân vật làm.', doan: ['Ngọn đèn của chú Đom Đóm', 'Đom Đóm Út có ngọn đèn nhỏ nhất đàn. Các anh bay thành dải sáng, còn Út chỉ lập loè một chấm. Tối ấy, gió to, Kiến Mẹ lạc đường, vừa đi vừa khóc. Các anh đèn to bay cao, không ai nhìn thấy. Út bay thấp nên thấy ngay. Chú đậu xuống ngọn cỏ, soi từng đoạn đường nhỏ. Kiến Mẹ lần theo chấm sáng, về đến tổ. “Đèn cháu vừa đúng bằng con đường của bác!” Út cười, chấm sáng nhỏ bỗng như ấm hơn.'],
mau: [['Út bay thấp nên thấy ngay.', 'Chữ nên cho biết nguyên nhân và kết quả: bay thấp, vì thế nhìn thấy.'], ['“Đèn cháu vừa đúng bằng con đường của bác!”', 'Kiến Mẹ không nói cảm ơn, nhưng ta suy ra: đèn nhỏ mà rất có ích.']],
meo: 'Hỏi: nhân vật làm gì? Việc đó cho thấy điều gì?', b: [
['Đèn của Út khác các anh thế nào?', ['Nhỏ nhất đàn', 'Sáng nhất đàn', 'Có màu đỏ'], 'Câu đầu tiên cho biết.'],
['Vì sao các anh không thấy Kiến Mẹ?', ['Vì bay quá cao', 'Vì ngủ quên', 'Vì không có đèn'], 'Các anh đèn to bay cao.'],
['Út giúp Kiến Mẹ bằng cách nào?', ['Đậu xuống cỏ, soi từng đoạn đường', 'Cõng Kiến Mẹ bay', 'Gọi các anh tới'], 'Chú soi từng đoạn đường nhỏ.'],
['“Chấm sáng như ấm hơn” cho thấy Út thế nào?', ['Vui vì mình có ích', 'Bị nóng', 'Buồn ngủ'], 'Út cười vì giúp được Kiến Mẹ.'],
['Câu nào đúng với bài học của truyện?', ['Nhỏ bé vẫn có việc mình làm tốt.', 'Đèn to luôn tốt hơn.', 'Ban đêm đừng ra ngoài.'], 'Đèn nhỏ của Út vừa đúng việc cần.'],
['Trong câu “Út bay thấp nên thấy ngay”, từ nào chỉ kết quả?', ['nên', 'thấp', 'ngay'], 'Sau chữ nên là kết quả.']] });
HOC({ i: 'd3giay', l: 3, p: 'doc', t: 'Vì sao giấy có thể sống lại', y: 'Đây là bài cho ta kiến thức. Đọc loại bài này, con tìm ý chính của từng phần.', doan: ['Vì sao giấy có thể sống lại', 'Giấy được làm từ sợi gỗ. Khi viết xong, tờ giấy cũ chưa phải là rác. Người ta ngâm giấy cũ vào nước, khuấy thành bột. Bột được lọc sạch mực, trải mỏng rồi ép khô. Thế là có tờ giấy mới. Mỗi lần làm lại, sợi gỗ ngắn đi một chút, nên giấy không thể làm lại mãi. Vì vậy, dùng cả hai mặt giấy vẫn là cách tiết kiệm tốt nhất.'],
mau: [['Người ta ngâm giấy cũ vào nước, khuấy thành bột.', 'Đây là bước đầu tiên. Bài kiến thức hay kể theo từng bước.'], ['Vì vậy, dùng cả hai mặt giấy vẫn là cách tiết kiệm tốt nhất.', 'Chữ vì vậy báo hiệu câu kết luận, tức là ý quan trọng nhất.']],
meo: 'Tìm chữ vì vậy, cho nên: ý chính thường nằm ở đó.', b: [
['Giấy được làm từ gì?', ['Sợi gỗ', 'Nhựa', 'Đất sét'], 'Câu đầu tiên cho biết.'],
['Bước đầu tiên khi làm lại giấy là gì?', ['Ngâm giấy cũ vào nước', 'Ép khô', 'Lọc mực'], 'Ngâm trước, rồi khuấy, lọc, ép.'],
['Vì sao giấy không thể làm lại mãi?', ['Vì sợi gỗ ngắn dần', 'Vì hết nước', 'Vì giấy bị mất màu'], 'Mỗi lần làm lại, sợi gỗ ngắn đi một chút.'],
['Theo bài, cách tiết kiệm tốt nhất là gì?', ['Dùng cả hai mặt giấy', 'Không viết nữa', 'Mua giấy mới'], 'Câu cuối, sau chữ vì vậy.'],
['Bài này viết ra để làm gì?', ['Cho ta biết thêm kiến thức', 'Kể chuyện cổ tích', 'Tả một người'], 'Bài giải thích cách giấy cũ thành giấy mới.'],
['“Giấy sống lại” trong tên bài nghĩa là gì?', ['Giấy cũ được làm thành giấy mới', 'Giấy biết đi', 'Giấy mọc thành cây'], 'Đó là cách nói ví von cho hấp dẫn.']] });
HOC({ i: 'd4thuyen', l: 4, p: 'doc', t: 'Người lái đò cuối cùng', y: 'Đọc truyện, con thử tìm chi tiết đắt nhất, tức là chi tiết nhỏ mà nói được nhiều điều.', doan: ['Người lái đò cuối cùng', 'Ngày cây cầu mới khánh thành, cả làng kéo nhau đi xem. Chỉ ông Bảy ngồi lại bên con đò cũ. Bốn mươi năm, ông chở bao lứa học trò qua sông, chưa một lần lỡ giờ trống. Chiều ấy, một cô giáo trẻ dắt học sinh xuống bến. “Thưa ông, hôm nay lớp con không đi cầu. Lớp con muốn đi đò một chuyến nữa ạ.” Ông Bảy quay mặt ra sông, lấy tay áo lau mái chèo đã khô cong. Con đò rời bến. Trên cầu, gió thổi cờ bay phần phật. Dưới nước, tiếng trẻ đọc bài vang cả một khúc sông.'],
mau: [['Chưa một lần lỡ giờ trống.', 'Một chi tiết ngắn mà nói được ông Bảy tận tuỵ suốt bốn mươi năm.'], ['Lấy tay áo lau mái chèo đã khô cong.', 'Mái chèo khô thì cần gì lau. Có lẽ ông đang giấu nước mắt.']],
meo: 'Hỏi: vì sao tác giả lại tả chi tiết này?', b: [
['Vì sao ông Bảy không đi xem cầu?', ['Vì ông lưu luyến con đò và công việc cũ', 'Vì ông không biết có cầu', 'Vì ông bận bán đò'], 'Có cầu rồi, con đò không còn ai đi.'],
['Chi tiết nào cho thấy ông tận tuỵ?', ['Chưa một lần lỡ giờ trống', 'Cầu mới khánh thành', 'Cờ bay phần phật'], 'Bốn mươi năm luôn đưa học trò đúng giờ.'],
['Cô giáo đưa học sinh xuống bến để làm gì?', ['Để cảm ơn và làm ông vui', 'Để trốn học', 'Vì cầu bị hỏng'], 'Lớp muốn đi đò một chuyến nữa.'],
['Ông Bảy “quay mặt ra sông” vì sao?', ['Vì xúc động, không muốn ai thấy', 'Vì giận lớp học', 'Vì tìm cá'], 'Kèm việc lau mái chèo khô, ta hiểu ông đang xúc động.'],
['Câu cuối đối lập hai hình ảnh nào?', ['Trên cầu và dưới nước', 'Ngày và đêm', 'Mưa và nắng'], 'Trên cầu có cờ bay, dưới nước có tiếng trẻ đọc bài.'],
['Câu tục ngữ nào hợp với việc cô trò làm?', ['Uống nước nhớ nguồn', 'Nước đến chân mới nhảy', 'Có công mài sắt có ngày nên kim'], 'Cô trò nhớ ơn người đã đưa mình qua sông.']] });
HOC({ i: 'd4tho', l: 4, p: 'doc', t: 'Bài thơ Áo mẹ', y: 'Đọc thơ, con tìm hình ảnh đẹp, rồi hỏi: hình ảnh ấy nói hộ tình cảm gì.', doan: ['Áo mẹ', 'Áo mẹ bạc màu vai / Nắng gửi vào từng sợi / Mẹ gánh cả mùa hè / Cho con ngồi bóng mát / Mai con khôn lớn rồi / Sẽ làm cây che nắng / Để vai áo mẹ xanh / Như thời còn con gái.'],
mau: [['Nắng gửi vào từng sợi.', 'Nắng được nhân hoá, biết gửi. Áo bạc vì mẹ làm việc ngoài nắng rất lâu.'], ['Mẹ gánh cả mùa hè.', 'Không ai gánh được mùa hè. Đó là cách nói về bao vất vả của mẹ.']],
meo: 'Tìm hình ảnh lạ, rồi hỏi nó nói hộ điều gì.', b: [
['Vì sao áo mẹ bạc màu?', ['Vì mẹ làm lụng dưới nắng', 'Vì áo mới mua', 'Vì mẹ thích màu bạc'], 'Nắng gửi vào từng sợi áo.'],
['“Nắng gửi vào từng sợi” dùng cách nào?', ['Nhân hoá', 'So sánh', 'Kể việc'], 'Nắng biết gửi như con người.'],
['“Mẹ gánh cả mùa hè” nói lên điều gì?', ['Sự vất vả của mẹ', 'Mẹ rất khoẻ', 'Mẹ đi du lịch'], 'Mẹ chịu nắng nóng để con được mát.'],
['Bạn nhỏ mong lớn lên làm gì?', ['Làm cây che nắng cho mẹ', 'Đi xa', 'Mua áo mới cho mình'], 'Sẽ làm cây che nắng.'],
['Khổ cuối có hình ảnh so sánh nào?', ['Vai áo xanh như thời con gái', 'Nắng như lửa', 'Mẹ như cây'], 'Có từ như ở dòng cuối.'],
['Tình cảm chính của bài thơ là gì?', ['Thương và biết ơn mẹ', 'Giận mẹ', 'Nhớ trường lớp'], 'Bạn nhỏ hiểu mẹ vất vả và muốn che chở cho mẹ.']] });
HOC({ i: 'd5vuon', l: 5, p: 'doc', t: 'Khu vườn không hàng rào', y: 'Bài này có một điều ẩn sau câu chuyện. Con tìm bằng cách nối các chi tiết lại với nhau.', doan: ['Khu vườn không hàng rào', 'Ông Lâm trồng ổi, và quanh vườn ông không có hàng rào. Trẻ con trong xóm hay lẻn vào hái. Có người khuyên ông rào lại. Ông chỉ treo một tấm bảng: “Ổi chín ở phía nam. Phía bắc còn xanh, ăn đau bụng.” Lũ trẻ đọc xong, nhìn nhau. Hôm sau, chúng vẫn đến, nhưng đi bằng cổng chính. Đứa xách nước, đứa nhặt lá. Mùa ổi năm ấy sai trĩu. Bác hàng xóm hỏi ông bí quyết. Ông cười: “Tôi có rào đấy chứ. Rào nằm trong lòng chúng nó.”'],
mau: [['“Ổi chín ở phía nam. Phía bắc còn xanh, ăn đau bụng.”', 'Ông không mắng, mà lo cho lũ trẻ. Đó là điều bất ngờ của truyện.'], ['Hôm sau, chúng vẫn đến, nhưng đi bằng cổng chính.', 'Lẻn vào đổi thành đi cổng chính: lũ trẻ đã thay đổi.']],
meo: 'So đầu truyện với cuối truyện: ai đã thay đổi, vì sao?', b: [
['Lúc đầu, lũ trẻ vào vườn thế nào?', ['Lẻn vào hái ổi', 'Đi bằng cổng chính', 'Xin phép ông'], 'Trẻ con trong xóm hay lẻn vào hái.'],
['Tấm bảng của ông Lâm cho thấy điều gì?', ['Ông quan tâm đến lũ trẻ', 'Ông muốn doạ chúng', 'Ông muốn bán ổi'], 'Ông chỉ chỗ ổi chín và lo chúng đau bụng.'],
['Chi tiết nào cho thấy lũ trẻ đã thay đổi?', ['Đi bằng cổng chính, xách nước, nhặt lá', 'Nhìn nhau', 'Hay lẻn vào'], 'Chúng đến để giúp ông.'],
['“Rào nằm trong lòng chúng nó” nghĩa là gì?', ['Lũ trẻ tự biết điều nên làm', 'Lũ trẻ giấu cái rào', 'Vườn có rào sắt'], 'Khi được tin tưởng, chúng tự giữ mình.'],
['Vì sao mùa ổi năm ấy sai trĩu?', ['Vì có lũ trẻ cùng chăm vườn', 'Vì ông rào vườn', 'Vì trời không mưa'], 'Đứa xách nước, đứa nhặt lá.'],
['Bài học hợp nhất của truyện là gì?', ['Lòng tin và tử tế có thể thay đổi người khác', 'Phải rào vườn thật kĩ', 'Không nên trồng ổi'], 'Ông Lâm tử tế, lũ trẻ cũng tử tế theo.']] });
HOC({ i: 'd5nuoc', l: 5, p: 'doc', t: 'Có nên tắt vòi nước khi đánh răng?', y: 'Đây là bài nêu ý kiến. Đọc loại bài này, con tách ra: ý kiến, lý do, bằng chứng.', doan: ['Có nên tắt vòi nước khi đánh răng?', 'Nhiều người nghĩ vài phút mở vòi thì có đáng gì. Tôi không nghĩ vậy. Hãy thử đặt một cái xô dưới vòi khi bạn đánh răng. Xong việc, bạn sẽ thấy xô nước gần đầy, trong khi thứ bạn cần chỉ là một cốc nhỏ. Cả nhà làm thế hai lần mỗi ngày thì phí đến bao nhiêu xô. Có nơi, trẻ em phải đi bộ rất xa mới lấy được một can nước. Tắt vòi chỉ mất một giây. Một giây ấy đáng để ta tập thành thói quen.'],
mau: [['Tôi không nghĩ vậy.', 'Đây là lúc tác giả nêu ý kiến của mình.'], ['Hãy thử đặt một cái xô dưới vòi khi bạn đánh răng.', 'Đây là bằng chứng ai cũng tự kiểm tra được, nên rất thuyết phục.']],
meo: 'Tách ba thứ: ý kiến, lý do, bằng chứng.', b: [
['Ý kiến của tác giả là gì?', ['Nên tắt vòi khi đánh răng', 'Không cần đánh răng', 'Nên mua xô to'], 'Cả bài hướng tới việc tắt vòi nước.'],
['Bằng chứng nào người đọc tự làm được?', ['Đặt xô dưới vòi rồi xem', 'Đi bộ rất xa', 'Mất một giây'], 'Tác giả mời ta thử ngay ở nhà.'],
['Tác giả nhắc trẻ em đi lấy nước để làm gì?', ['Để ta thấy nước quý thế nào', 'Để kể chuyện đi bộ', 'Để khen cái can'], 'Có nơi rất thiếu nước.'],
['Câu mở đầu nêu ý kiến của ai?', ['Của nhiều người, trái với tác giả', 'Của tác giả', 'Của trẻ em'], 'Nhiều người nghĩ, còn tôi không nghĩ vậy.'],
['Câu nào kêu gọi hành động?', ['Một giây ấy đáng để ta tập thành thói quen.', 'Xô nước gần đầy.', 'Có nơi trẻ em phải đi rất xa.'], 'Mời người đọc tập một thói quen.'],
['Cách viết nào làm bài thuyết phục?', ['Có việc làm thử và so sánh cụ thể', 'Nói thật to', 'Dùng nhiều từ khó'], 'Một xô nước so với một cốc nhỏ, ai cũng thấy.']] });
