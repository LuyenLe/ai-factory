/* Bài học về câu (p 'cau'), viết văn (p 'van') và phân biệt ba loại câu dân gian (p 'loai', hiện ở cả ba mục).
   y mở đầu · mau [[câu, giảng]] thầy làm mẫu · meo mẹo nhớ
   b ngân hàng bài tập: có nhan thì [câu, thứ tự nhãn đúng, vì sao]; không thì [câu hỏi, [đáp án, nhiễu...], vì sao]
   cham: [câu tách bằng "|", thứ tự phần đúng, vì sao], hoi là câu hỏi chung · de đề viết, goi các điều tự kiểm */
/* ===== NHẬN DẠNG CÂU ===== */
HOC({ i: 'c1cham', l: 1, p: 'cau', t: 'Chữ hoa và dấu chấm', y: 'Một câu giống như một đoàn tàu. Đầu tàu là chữ viết hoa, cuối tàu là dấu chấm.',
mau: [['Mẹ nấu cơm.', 'Chữ Mẹ đứng đầu câu nên viết hoa. Hết câu có dấu chấm.'], ['Con mèo nằm ngủ. Nó ngáy khò khò.', 'Đây là hai câu. Mỗi câu có một chữ hoa ở đầu và một dấu chấm ở cuối.']],
meo: 'Mở đầu viết hoa, hết câu nhớ dấu chấm.', b: [
['Câu nào viết đúng?', ['Bé đi học.', 'bé đi học.', 'Bé đi học'], 'Câu đúng có chữ hoa ở đầu và dấu chấm ở cuối.'],
['Câu nào viết đúng?', ['Bà kể chuyện.', 'Bà kể chuyện', 'bà kể chuyện'], 'Đủ chữ hoa ở đầu và dấu chấm ở cuối.'],
['Câu nào viết đúng?', ['Trời mưa to.', 'trời mưa to.', 'trời Mưa to.'], 'Chỉ chữ đầu câu viết hoa.'],
['Có mấy câu? “Trời nắng. Em đi chơi.”', ['2 câu', '1 câu', '3 câu'], 'Có hai dấu chấm nên là hai câu.'],
['Có mấy câu? “Gà gáy. Bé dậy. Bé rửa mặt.”', ['3 câu', '2 câu', '1 câu'], 'Đếm dấu chấm: một, hai, ba. Có ba câu.'],
['Câu “lan hát rất hay.” cần sửa chỗ nào?', ['Viết hoa chữ Lan', 'Bỏ dấu chấm', 'Viết hoa chữ hay'], 'Lan đứng đầu câu, lại là tên người, nên phải viết hoa.'],
['Câu “Em yêu bà” còn thiếu gì?', ['Dấu chấm', 'Chữ hoa', 'Không thiếu gì'], 'Hết câu phải có dấu chấm.'],
['Tên bạn nào viết đúng?', ['Minh', 'minh', 'miNh'], 'Tên người luôn viết hoa chữ cái đầu.']] });
HOC({ i: 'c1hoi', l: 1, p: 'cau', t: 'Dấu chấm hay dấu hỏi', y: 'Khi kể, ta dùng dấu chấm. Khi hỏi, ta dùng dấu chấm hỏi.', nhan: ['Dấu chấm .', 'Dấu chấm hỏi ?'],
mau: [['Bé ăn cơm rồi.', 'Câu này kể cho ta biết. Cuối câu là dấu chấm.'], ['Bé ăn cơm chưa?', 'Câu này hỏi, có chữ chưa. Cuối câu là dấu chấm hỏi.']],
meo: 'Có chữ ai, gì, đâu, mấy, chưa, không mà muốn được trả lời thì đặt dấu chấm hỏi.', hoi: 'Cuối câu đặt dấu gì?', b: [
['Bạn tên là gì', 1, 'Có chữ gì để hỏi tên.'], ['Em tên là Hoa', 0, 'Câu này nói cho ta biết tên.'], ['Mẹ đi đâu', 1, 'Có chữ đâu để hỏi nơi chốn.'], ['Mẹ đi chợ', 0, 'Câu này kể việc mẹ làm.'], ['Con mấy tuổi', 1, 'Có chữ mấy để hỏi số tuổi.'], ['Ai làm rơi bút', 1, 'Có chữ ai để hỏi người.'], ['Con chó sủa gâu gâu', 0, 'Câu này kể về con chó.'], ['Trời hôm nay rất mát', 0, 'Câu này kể về thời tiết.'], ['Bà có mệt không', 1, 'Có cặp chữ có, không để hỏi.']] });
HOC({ i: 'c1ghep', l: 1, p: 'cau', t: 'Ghép thành câu đủ ý', y: 'Một câu trọn vẹn cho ta biết đang nói về ai, và người đó làm gì hoặc như thế nào.',
mau: [['Bé Na', 'Mới có tên bé Na. Chưa biết bé làm gì, nên chưa thành câu.'], ['Bé Na tưới hoa.', 'Bây giờ đã rõ bé Na làm gì. Đây là một câu đủ ý.']],
meo: 'Hỏi thử: Ai? Làm gì? Trả lời được cả hai thì câu đã đủ.', b: [
['Cái nào là một câu đủ ý?', ['Bố sửa xe đạp.', 'Chiếc xe đạp', 'Đang sửa'], 'Có người là bố, có việc là sửa xe đạp.'],
['Cái nào là một câu đủ ý?', ['Chim hót trên cành.', 'Trên cành cây', 'Con chim nhỏ'], 'Có con chim, có việc hót.'],
['Ghép tiếp cho đủ ý: “Đàn cá ...”', ['bơi trong hồ.', 'trong hồ nước', 'màu'], 'Đàn cá làm gì? Bơi trong hồ.'],
['Ghép tiếp cho đủ ý: “... kể chuyện cho em nghe.”', ['Bà', 'Rất vui', 'Buổi tối'], 'Ai kể chuyện? Bà kể chuyện.'],
['Xếp thành câu: học / em / bài', ['Em học bài.', 'Bài em học.', 'Học bài em.'], 'Ai? Em. Làm gì? Học bài.'],
['Xếp thành câu: đẹp / hoa / rất', ['Hoa rất đẹp.', 'Rất hoa đẹp.', 'Đẹp hoa rất.'], 'Cái gì? Hoa. Như thế nào? Rất đẹp.'],
['Cái nào chưa thành câu?', ['Những bông hoa hồng', 'Hoa hồng nở.', 'Em hái hoa.'], 'Những bông hoa hồng làm sao? Chưa nói rõ nên chưa thành câu.']] });
HOC({ i: 'c2ai', l: 2, p: 'cau', t: 'Ba kiểu câu: là gì, làm gì, thế nào', y: 'Câu giới thiệu trả lời Ai là gì. Câu nêu hoạt động trả lời Ai làm gì. Câu nêu đặc điểm trả lời Ai thế nào.', nhan: ['Giới thiệu (là gì)', 'Hoạt động (làm gì)', 'Đặc điểm (thế nào)'],
mau: [['Mẹ em là bác sĩ.', 'Có chữ là, cho biết mẹ là ai. Đây là câu giới thiệu.'], ['Mẹ em khám bệnh.', 'Khám bệnh là việc làm. Đây là câu nêu hoạt động.'], ['Mẹ em rất dịu dàng.', 'Dịu dàng là tính nết. Đây là câu nêu đặc điểm.']],
meo: 'Có “là” để giới thiệu. Có việc làm thì là hoạt động. Có màu sắc, hình dáng, tính nết thì là đặc điểm.', hoi: 'Câu này thuộc kiểu nào?', b: [
['Bố em là thợ mộc.', 0, 'Có chữ là, giới thiệu nghề của bố.'], ['Bố em đóng tủ.', 1, 'Đóng tủ là việc làm.'], ['Đôi tay bố rất khoẻ.', 2, 'Khoẻ là đặc điểm.'], ['Gà trống gáy vang.', 1, 'Gáy là hoạt động của gà.'], ['Bộ lông gà trống óng mượt.', 2, 'Óng mượt là đặc điểm của bộ lông.'], ['Gà trống là đồng hồ của cả xóm.', 0, 'Có chữ là, giới thiệu gà trống như chiếc đồng hồ.'], ['Hà Nội là thủ đô của nước ta.', 0, 'Có chữ là, giới thiệu về Hà Nội.'], ['Các bạn đá cầu ngoài sân.', 1, 'Đá cầu là hoạt động.'], ['Sân trường rộng và mát.', 2, 'Rộng và mát là đặc điểm.'], ['Em bé cười khanh khách.', 1, 'Cười là hoạt động.']] });
HOC({ i: 'c2phay', l: 2, p: 'cau', t: 'Dấu phẩy ngăn cách', y: 'Khi kể nhiều người, nhiều vật hoặc nhiều việc liền nhau, ta đặt dấu phẩy ở giữa để dễ đọc.',
mau: [['Trong vườn có cam, bưởi, ổi và xoài.', 'Có bốn loại cây. Ta đặt dấu phẩy giữa các tên. Trước chữ và thì không cần dấu phẩy.'], ['Sáng nay, em dậy sớm.', 'Sáng nay chỉ thời gian, đứng ở đầu câu. Ta đặt dấu phẩy ở sau.']],
meo: 'Kể một loạt thì phẩy ở giữa. Nói lúc nào, ở đâu trước thì phẩy ở sau.', b: [
['Câu nào đặt dấu phẩy đúng?', ['Mẹ mua thịt, cá, rau.', 'Mẹ, mua thịt cá rau.', 'Mẹ mua, thịt cá rau.'], 'Thịt, cá, rau là một loạt món nên ngăn bằng dấu phẩy.'],
['Câu nào đặt dấu phẩy đúng?', ['Buổi chiều, em đá bóng.', 'Buổi, chiều em đá bóng.', 'Buổi chiều em, đá bóng.'], 'Buổi chiều chỉ thời gian, phẩy đứng ngay sau.'],
['Câu nào đặt dấu phẩy đúng?', ['Lan hát, múa và đọc thơ.', 'Lan, hát múa và đọc thơ.', 'Lan hát múa và, đọc thơ.'], 'Hát và múa là hai việc kể liền nhau.'],
['Câu “Hè này em về quê.” đặt dấu phẩy sau chữ nào?', ['này', 'em', 'về'], 'Hè này chỉ thời gian: Hè này, em về quê.'],
['Câu nào đặt dấu phẩy đúng?', ['Trên cây, chim hót líu lo.', 'Trên, cây chim hót líu lo.', 'Trên cây chim, hót líu lo.'], 'Trên cây chỉ nơi chốn, phẩy đứng ngay sau.'],
['“Chợ có bán cá tôm cua.” cần thêm dấu phẩy sau chữ nào?', ['cá và tôm', 'chợ', 'bán'], 'Cá, tôm, cua là ba thứ kể liền nhau.']] });
HOC({ i: 'c3loai', l: 3, p: 'loai', t: 'Thành ngữ, tục ngữ hay ca dao', y: 'Ba loại câu dân gian giống ba anh em. Nhìn kĩ thì mỗi người một vẻ.', nhan: ['Thành ngữ', 'Tục ngữ', 'Ca dao'],
mau: [['Nhanh như chớp', 'Đây chưa phải một câu trọn ý, chỉ là một cụm từ có sẵn. Ta ghép nó vào câu của mình: Bạn Nam chạy nhanh như chớp. Đó là thành ngữ.'], ['Có công mài sắt, có ngày nên kim', 'Đây là một câu ngắn, trọn ý, cho ta một lời khuyên hoặc một kinh nghiệm. Đó là tục ngữ.'], ['Bầu ơi thương lấy bí cùng / Tuy rằng khác giống nhưng chung một giàn', 'Đây là câu thơ dân gian, thường có dòng 6 tiếng, dòng 8 tiếng, nói về tình cảm, hát lên được. Đó là ca dao.']],
meo: 'Cụm từ để ghép vào câu là thành ngữ. Câu ngắn có lời khuyên là tục ngữ. Câu thơ hát được là ca dao.', hoi: 'Câu này là loại nào?', khoLoai: 1, b: [] });
HOC({ i: 'c3ke', l: 3, p: 'cau', t: 'Câu kể, hỏi, khiến, cảm', y: 'Ta nói để kể, để hỏi, để nhờ hoặc để bộc lộ cảm xúc. Mỗi mục đích có một loại câu.', nhan: ['Câu kể', 'Câu hỏi', 'Câu khiến', 'Câu cảm'],
mau: [['Trời đang mưa.', 'Kể một việc, cuối câu có dấu chấm. Đây là câu kể.'], ['Trời mưa chưa nhỉ?', 'Hỏi điều chưa biết, cuối câu có dấu chấm hỏi. Đây là câu hỏi.'], ['Con mang áo mưa nhé!', 'Dặn dò, nhờ người khác làm. Đây là câu khiến.'], ['Ôi, mưa to quá!', 'Bộc lộ cảm xúc, có chữ ôi, quá. Đây là câu cảm.']],
meo: 'Hãy, đừng, chớ, nhé: câu khiến. Ôi, chao, quá, thật: câu cảm. Câu khiến và câu cảm đều có thể dùng dấu chấm than, nên phải xem người nói muốn gì.', hoi: 'Câu này thuộc loại nào?', b: [
['Em được cô khen.', 0, 'Kể một việc, cuối câu là dấu chấm.'], ['Ai đang gõ cửa đấy?', 1, 'Hỏi điều chưa biết.'], ['Đừng hái hoa trong công viên!', 2, 'Có chữ đừng, yêu cầu không làm.'], ['Bông hoa đẹp quá!', 3, 'Có chữ quá, bộc lộ sự thích thú.'], ['Bạn cho mình mượn bút nhé!', 2, 'Nhờ bạn làm một việc.'], ['Chao ôi, biển rộng làm sao!', 3, 'Có chao ôi, làm sao, tỏ sự ngạc nhiên.'], ['Đàn chim bay về phương Nam.', 0, 'Kể về đàn chim.'], ['Vì sao lá cây có màu xanh?', 1, 'Có chữ vì sao để hỏi.'], ['Hãy giữ trật tự!', 2, 'Có chữ hãy, yêu cầu làm.'], ['A, mẹ đã về!', 3, 'Có tiếng reo a, bộc lộ niềm vui.'], ['Hôm nay là sinh nhật của bà.', 0, 'Kể, giới thiệu một ngày.']] });
HOC({ i: 'c3dan', l: 3, p: 'cau', t: 'Dấu hai chấm và ngoặc kép', y: 'Khi chép lại lời ai đó nói, ta báo trước bằng dấu hai chấm và đặt lời nói trong ngoặc kép.',
mau: [['Mẹ dặn: “Con nhớ mang ô nhé!”', 'Dấu hai chấm báo sắp có lời nói. Ngoặc kép ôm trọn lời của mẹ.'], ['Nhà em có ba người: bố, mẹ và em.', 'Dấu hai chấm còn báo sắp kể ra một loạt.']],
meo: 'Hai chấm là lời báo trước. Ngoặc kép là đôi tay ôm lời nói.', b: [
['Câu nào viết đúng?', ['Bà bảo: “Cháu ngoan lắm!”', 'Bà “bảo: Cháu ngoan lắm!”', 'Bà bảo “Cháu: ngoan lắm!”'], 'Hai chấm đứng sau chữ bảo, ngoặc kép ôm lời bà.'],
['Dấu hai chấm trong câu “Cặp em có: sách, vở, bút.” dùng để làm gì?', ['Báo sắp kể ra một loạt', 'Báo lời nói', 'Kết thúc câu'], 'Sau dấu hai chấm là các đồ vật được kể ra.'],
['Dấu hai chấm trong câu: Nam reo lên: “Thắng rồi!” dùng để làm gì?', ['Báo lời nói', 'Báo sắp kể ra một loạt', 'Để hỏi'], 'Sau dấu hai chấm là lời của Nam.'],
['Ngoặc kép dùng để làm gì?', ['Đánh dấu lời nói được chép lại', 'Kết thúc câu', 'Ngăn các từ kể liền nhau'], 'Ngoặc kép ôm lời nói của nhân vật.'],
['Câu nào viết đúng?', ['Thầy hỏi: “Ai xung phong?”', 'Thầy hỏi “Ai xung phong”?', 'Thầy: hỏi Ai xung phong?'], 'Dấu hỏi thuộc về lời thầy nên nằm trong ngoặc kép.'],
['Khi viết tục ngữ vào bài văn sau dấu hai chấm, nên đặt câu tục ngữ ở đâu?', ['Trong ngoặc kép', 'Ở cuối trang', 'Trong ngoặc tròn'], 'Đó là lời được dẫn lại nên đặt trong ngoặc kép.']] });
HOC({ i: 'c4cn', l: 4, p: 'cau', t: 'Tìm chủ ngữ', y: 'Chủ ngữ cho biết câu nói về ai, cái gì, con gì.', cham: 1, hoi: 'Chạm vào chủ ngữ của câu.',
mau: [['Đàn cò | bay về tổ.', 'Hỏi: Con gì bay về tổ? Đàn cò. Vậy đàn cò là chủ ngữ.'], ['Trên sân, | các bạn nhỏ | nhảy dây.', 'Hỏi: Ai nhảy dây? Các bạn nhỏ. Trên sân chỉ nơi chốn, không phải chủ ngữ.']],
meo: 'Đặt câu hỏi Ai, Cái gì, Con gì. Phần trả lời chính là chủ ngữ.', b: [
['Ông em | trồng một cây khế.', 0, 'Ai trồng cây khế? Ông em.'], ['Sáng sớm, | mặt trời | nhô lên khỏi rặng tre.', 1, 'Cái gì nhô lên? Mặt trời.'], ['Những giọt sương | long lanh trên lá.', 0, 'Cái gì long lanh? Những giọt sương.'], ['Trong vườn, | bầy ong | đang hút mật.', 1, 'Con gì hút mật? Bầy ong.'], ['Tiếng trống trường | vang lên rộn rã.', 0, 'Cái gì vang lên? Tiếng trống trường.'], ['Vì trời mưa, | trận đấu | phải dừng lại.', 1, 'Cái gì phải dừng? Trận đấu.'], ['Bạn Mai và em | cùng trực nhật.', 0, 'Ai trực nhật? Bạn Mai và em, cả hai người.'], ['Mùa thu, | lá bàng | chuyển sang màu đỏ.', 1, 'Cái gì chuyển màu? Lá bàng.']] });
HOC({ i: 'c4vn', l: 4, p: 'cau', t: 'Tìm vị ngữ', y: 'Vị ngữ cho biết chủ ngữ làm gì, thế nào hoặc là ai.', cham: 1, hoi: 'Chạm vào vị ngữ của câu.',
mau: [['Chú mèo | rình chuột bên bồ thóc.', 'Chú mèo làm gì? Rình chuột bên bồ thóc. Đó là vị ngữ.'], ['Buổi trưa, | cánh đồng | vắng lặng.', 'Cánh đồng thế nào? Vắng lặng. Đó là vị ngữ.']],
meo: 'Đọc chủ ngữ rồi hỏi: làm gì, thế nào, là gì. Phần trả lời là vị ngữ.', b: [
['Bà nội | têm trầu bên hiên nhà.', 1, 'Bà nội làm gì? Têm trầu bên hiên nhà.'], ['Đêm rằm, | trăng | sáng vằng vặc.', 2, 'Trăng thế nào? Sáng vằng vặc.'], ['Nguyễn Hiền | là trạng nguyên nhỏ tuổi nhất nước ta.', 1, 'Nguyễn Hiền là ai? Là trạng nguyên nhỏ tuổi nhất nước ta.'], ['Trên cành cao, | con sáo | hót líu lo.', 2, 'Con sáo làm gì? Hót líu lo.'], ['Dòng sông quê em | hiền hoà.', 1, 'Dòng sông thế nào? Hiền hoà.'], ['Chiều chiều, | lũ trẻ | thả diều trên đê.', 2, 'Lũ trẻ làm gì? Thả diều trên đê.'], ['Chiếc áo mẹ may | vừa khít người em.', 1, 'Chiếc áo thế nào? Vừa khít người em.'], ['Từ xa, | đoàn tàu | hú còi inh ỏi.', 2, 'Đoàn tàu làm gì? Hú còi inh ỏi.']] });
HOC({ i: 'c4tn', l: 4, p: 'cau', t: 'Trạng ngữ nói thêm điều gì', y: 'Trạng ngữ là phần thêm vào câu, cho biết khi nào, ở đâu, vì sao, để làm gì, bằng gì.', nhan: ['Khi nào', 'Ở đâu', 'Vì sao', 'Để làm gì'],
mau: [['Tối qua, cả nhà em ngắm trăng.', 'Tối qua trả lời câu hỏi khi nào. Đây là trạng ngữ chỉ thời gian.'], ['Vì chăm học, Lan tiến bộ nhanh.', 'Vì chăm học trả lời câu hỏi vì sao. Đây là trạng ngữ chỉ nguyên nhân.']],
meo: 'Trạng ngữ thường đứng đầu câu, có dấu phẩy theo sau. Bỏ đi thì câu vẫn đủ ý.', hoi: 'Phần đứng trước dấu phẩy trả lời câu hỏi nào?', b: [
['Mùa xuân, hoa đào nở rộ.', 0, 'Mùa xuân chỉ thời gian.'], ['Ngoài vườn, chích choè hót vang.', 1, 'Ngoài vườn chỉ nơi chốn.'], ['Vì mưa lớn, đường làng ngập nước.', 2, 'Mưa lớn là nguyên nhân.'], ['Để khoẻ mạnh, em tập thể dục mỗi sáng.', 3, 'Khoẻ mạnh là mục đích.'], ['Trên bầu trời, đàn sếu sải cánh.', 1, 'Trên bầu trời chỉ nơi chốn.'], ['Nhờ cô động viên, em tự tin hơn.', 2, 'Cô động viên là lí do em tự tin.'], ['Hôm qua, lớp em đi tham quan.', 0, 'Hôm qua chỉ thời gian.'], ['Để tặng mẹ, bé vẽ một bức tranh.', 3, 'Tặng mẹ là mục đích.'], ['Dưới gốc đa, các cụ ngồi hóng mát.', 1, 'Dưới gốc đa chỉ nơi chốn.']] });
HOC({ i: 'c5don', l: 5, p: 'cau', t: 'Câu đơn và câu ghép', y: 'Câu đơn có một cụm chủ ngữ, vị ngữ. Câu ghép có từ hai cụm trở lên, mỗi cụm gọi là một vế.', nhan: ['Câu đơn', 'Câu ghép'],
mau: [['Gió thổi mạnh.', 'Chủ ngữ là gió, vị ngữ là thổi mạnh. Chỉ có một cụm, đây là câu đơn.'], ['Gió thổi mạnh, lá rơi đầy sân.', 'Vế một: gió thổi mạnh. Vế hai: lá rơi đầy sân. Có hai cụm, đây là câu ghép.'], ['Sáng nay, bà và mẹ ra chợ mua hoa.', 'Câu này dài nhưng chỉ có một cụm: bà và mẹ, ra chợ mua hoa. Đây vẫn là câu đơn.']],
meo: 'Đừng nhìn câu dài hay ngắn. Hãy đếm số cụm chủ ngữ, vị ngữ.', hoi: 'Đây là câu đơn hay câu ghép?', b: [
['Trời xanh, mây trắng.', 1, 'Hai vế: trời xanh; mây trắng.'], ['Trên cánh đồng rộng, đàn trâu thung thăng gặm cỏ.', 0, 'Chỉ có một cụm: đàn trâu, thung thăng gặm cỏ. Phần đầu là trạng ngữ.'], ['Mẹ nấu cơm còn em nhặt rau.', 1, 'Hai vế nối bằng chữ còn.'], ['Lan và Huệ học cùng lớp.', 0, 'Hai người nhưng cùng một chủ ngữ, một vị ngữ.'], ['Vì trời rét nên em mặc áo ấm.', 1, 'Hai vế nối bằng cặp vì, nên.'], ['Em ăn sáng, đánh răng rồi đi học.', 0, 'Một chủ ngữ là em, làm nhiều việc.'], ['Chim hót, hoa nở, nắng vàng rực rỡ.', 1, 'Có ba vế.'], ['Buổi sáng mùa đông năm ấy, ông tôi dậy rất sớm.', 0, 'Chỉ có một cụm: ông tôi, dậy rất sớm.'], ['Tuy nhà xa nhưng Nam luôn đi học đúng giờ.', 1, 'Hai vế nối bằng cặp tuy, nhưng.']] });
HOC({ i: 'c5cap', l: 5, p: 'cau', t: 'Cặp từ nối các vế câu', y: 'Các vế câu ghép thường nắm tay nhau bằng một cặp từ nối. Chọn đúng cặp thì ý mới rõ.', nhan: ['Vì … nên', 'Nếu … thì', 'Tuy … nhưng', 'Không những … mà còn'],
mau: [['Vì đường trơn nên em đi chậm.', 'Vì chỉ nguyên nhân, nên chỉ kết quả.'], ['Nếu mai nắng thì cả lớp đi cắm trại.', 'Nếu nêu điều kiện, thì nêu điều sẽ xảy ra.'], ['Tuy còn nhỏ nhưng Bin rất tự lập.', 'Tuy và nhưng nối hai ý trái ngược.'], ['Không những Lan học giỏi mà bạn còn hát hay.', 'Cặp này thêm một ý mạnh hơn ý trước.']],
meo: 'Nguyên nhân: vì, nên. Điều kiện: nếu, thì. Trái ngược: tuy, nhưng. Tăng thêm: không những, mà còn.', hoi: 'Chọn cặp từ nối hợp nhất cho hai chỗ trống.', b: [
['… trời mưa to … trận bóng phải hoãn.', 0, 'Mưa to là nguyên nhân, hoãn là kết quả.'], ['… em chăm tập … em sẽ bơi giỏi.', 1, 'Chăm tập là điều kiện, việc bơi giỏi chưa xảy ra.'], ['… trời rét … các bác vẫn ra đồng.', 2, 'Trời rét mà vẫn ra đồng là hai ý trái ngược.'], ['… bạn ấy vẽ đẹp … bạn ấy … đàn rất hay.', 3, 'Vẽ đẹp rồi lại đàn hay, ý sau thêm vào ý trước.'], ['… quên mang ô … Hùng bị ướt hết.', 0, 'Quên ô là nguyên nhân.'], ['… ngày mai được nghỉ … em sẽ về thăm bà.', 1, 'Ngày mai chưa tới, đây là điều kiện.'], ['… bài toán khó … Mai vẫn giải được.', 2, 'Bài khó mà vẫn giải được, hai ý trái ngược.'], ['… cây bàng cho bóng mát … nó … làm đẹp sân trường.', 3, 'Thêm một ích lợi nữa của cây bàng.']] });
HOC({ i: 'c5lien', l: 5, p: 'cau', t: 'Nối các câu cho liền mạch', y: 'Đoạn văn hay thì các câu phải nắm tay nhau. Có ba cách: lặp từ, thay từ và dùng từ nối.', nhan: ['Lặp từ', 'Thay từ', 'Từ nối'],
mau: [['Em có một chú chó. Chú chó ấy tên là Vện.', 'Chú chó được nhắc lại ở câu sau. Đó là lặp từ.'], ['Lan rất chăm. Bạn ấy luôn dậy sớm học bài.', 'Bạn ấy thay cho Lan. Đó là thay từ.'], ['Em ôn bài kĩ. Vì vậy, em làm bài rất tốt.', 'Vì vậy nối hai câu lại. Đó là từ nối.']],
meo: 'Thay từ giúp văn đỡ lặp. Từ nối như vì vậy, tuy nhiên, sau đó giúp ý trôi chảy.', hoi: 'Hai câu này nối với nhau bằng cách nào?', b: [
['Vua Hùng có con gái tên là Mị Nương. Nàng đẹp như hoa.', 1, 'Nàng thay cho Mị Nương.'], ['Trời tối dần. Tuy nhiên, các bác vẫn gặt lúa.', 2, 'Tuy nhiên là từ nối.'], ['Quê em có dòng sông. Dòng sông ấy hiền hoà quanh năm.', 0, 'Dòng sông được lặp lại.'], ['Nguyễn Trãi là nhà thơ lớn. Ông còn là vị quân sư tài giỏi.', 1, 'Ông thay cho Nguyễn Trãi.'], ['Em làm bài tập. Sau đó, em giúp mẹ nấu cơm.', 2, 'Sau đó là từ nối chỉ thứ tự.'], ['Trước nhà có cây bàng. Cây bàng xoè tán như chiếc ô.', 0, 'Cây bàng được lặp lại.'], ['Đàn gà con ùa ra sân. Chúng tranh nhau nhặt thóc.', 1, 'Chúng thay cho đàn gà con.'], ['Hoa hay giúp bạn. Vì thế, cả lớp yêu quý Hoa.', 2, 'Vì thế là từ nối.']] });
/* ===== LÀM VĂN HAY ===== */
HOC({ i: 'v1them', l: 1, p: 'van', t: 'Thêm một chi tiết cho câu', y: 'Câu ngắn giống cái cây trơ cành. Thêm chi tiết là thêm lá, thêm hoa.',
mau: [['Mèo ngủ.', 'Câu đúng rồi, nhưng còn đơn giản quá.'], ['Mèo mun ngủ.', 'Thêm màu lông: con mèo nào? Mèo mun.'], ['Mèo mun ngủ ngon lành trên ghế.', 'Thêm ngủ thế nào, ngủ ở đâu. Đọc lên là thấy ngay hình ảnh.']],
meo: 'Hỏi thêm: Màu gì? Ở đâu? Như thế nào?', b: [
['Câu nào cho con thấy rõ nhất?', ['Bé Na cười tươi như hoa.', 'Bé cười.', 'Bé Na cười.'], 'Có thêm cười như thế nào.'],
['Câu nào cho con thấy rõ nhất?', ['Quả cam chín vàng trên cành.', 'Có quả cam.', 'Quả cam chín.'], 'Có thêm màu sắc và nơi chốn.'],
['Thêm từ nào để tả màu? “Chiếc áo ... của em.”', ['đỏ tươi', 'mới mua', 'hôm qua'], 'Đỏ tươi là từ tả màu.'],
['Thêm từ nào để biết ở đâu? “Chim hót ...”', ['trên cành cây', 'rất hay', 'buổi sáng'], 'Trên cành cây chỉ nơi chốn.'],
['Thêm từ nào để biết như thế nào? “Bé chạy ...”', ['thật nhanh', 'ngoài sân', 'cùng mẹ'], 'Thật nhanh cho biết bé chạy thế nào.'],
['Câu nào cho con thấy rõ nhất?', ['Mưa rơi lộp độp trên mái nhà.', 'Mưa rơi.', 'Trời có mưa.'], 'Có tiếng mưa và nơi mưa rơi.']],
de: 'Viết 1 đến 2 câu về con vật con thích. Nhớ thêm màu sắc hoặc việc nó làm.', goi: ['hoa', 'cham', 'dai'] });
HOC({ i: 'v2tu', l: 2, p: 'van', t: 'Chọn từ gợi hình, gợi tiếng', y: 'Có những từ đọc lên là thấy hình, nghe tiếng. Hãy dùng chúng thay cho từ chung chung.',
mau: [['Suối chảy.', 'Ta chưa nghe thấy tiếng suối.'], ['Suối chảy róc rách.', 'Róc rách làm ta nghe được tiếng nước. Đó là từ gợi tiếng.'], ['Suối chảy róc rách, nước trong vắt.', 'Trong vắt làm ta nhìn thấy dòng nước. Đó là từ gợi hình.']],
meo: 'Nhắm mắt lại, hỏi: con nghe tiếng gì, con thấy hình gì? Rồi chọn từ.', b: [
['Từ nào tả tiếng lá khô dưới chân?', ['xào xạc', 'long lanh', 'mênh mông'], 'Xào xạc là tiếng lá.'],
['Từ nào tả giọt sương trên lá?', ['long lanh', 'ầm ầm', 'lộp độp'], 'Long lanh tả vẻ sáng đẹp của giọt sương.'],
['“Tiếng sấm nổ ...” chọn từ nào?', ['đì đùng', 'thì thầm', 'róc rách'], 'Đì đùng là tiếng sấm to.'],
['“Em bé bước đi ...” chọn từ nào để tả em bé tập đi?', ['chập chững', 'vun vút', 'sừng sững'], 'Chập chững là bước chưa vững.'],
['“Cánh đồng lúa rộng ...” chọn từ nào?', ['mênh mông', 'nho nhỏ', 'tròn trịa'], 'Mênh mông là rất rộng.'],
['Câu nào gợi hình nhất?', ['Đàn cá tung tăng bơi lội.', 'Có đàn cá ở hồ.', 'Cá ở trong nước.'], 'Tung tăng cho thấy đàn cá vui vẻ.'],
['“Gió thổi ... qua khe cửa.” chọn từ nào?', ['vi vu', 'khúc khích', 'lạch bạch'], 'Vi vu là tiếng gió.']],
de: 'Viết 2 đến 3 câu tả một cơn mưa. Dùng ít nhất một từ gợi tiếng như lộp độp, rào rào.', goi: ['hoa', 'cham', 'lay'] });
HOC({ i: 'v2ke', l: 2, p: 'van', t: 'Kể việc theo thứ tự', y: 'Kể lộn xộn thì người nghe khó hiểu. Hãy kể việc trước nói trước, việc sau nói sau.',
mau: [['Em ăn sáng. Em ngủ dậy. Em đến trường.', 'Chưa ngủ dậy sao ăn sáng được? Thứ tự bị lộn.'], ['Đầu tiên, em ngủ dậy. Sau đó, em ăn sáng. Cuối cùng, em đến trường.', 'Đúng thứ tự rồi, lại có đầu tiên, sau đó, cuối cùng dẫn đường.']],
meo: 'Bốn từ dẫn đường: đầu tiên, tiếp theo, sau đó, cuối cùng.', b: [
['Trồng cây, việc nào làm đầu tiên?', ['Đào hố', 'Tưới nước', 'Lấp đất'], 'Phải có hố mới đặt cây xuống được.'],
['Chọn từ: “..., em vo gạo. Sau đó, em bật nồi cơm.”', ['Đầu tiên', 'Cuối cùng', 'Nhưng'], 'Vo gạo là việc làm trước nhất.'],
['Chọn từ: “Em rửa rau, thái rau. ..., em xếp rau ra đĩa.”', ['Cuối cùng', 'Đầu tiên', 'Vì'], 'Xếp ra đĩa là việc sau hết.'],
['Thứ tự nào đúng khi gửi thư?', ['Viết thư, cho vào phong bì, gửi đi', 'Gửi đi, viết thư, cho vào phong bì', 'Cho vào phong bì, gửi đi, viết thư'], 'Viết xong mới cho vào phong bì rồi gửi.'],
['Câu nào nên đứng cuối đoạn kể buổi đi biển?', ['Ra về, em cứ ngoái nhìn biển mãi.', 'Sáng sớm, cả nhà lên xe.', 'Đến nơi, em chạy ào xuống nước.'], 'Ra về là việc xảy ra sau cùng.'],
['Câu nào nên đứng đầu đoạn kể buổi đi biển?', ['Chủ nhật vừa rồi, nhà em đi biển.', 'Em xây lâu đài cát.', 'Em chào biển ra về.'], 'Câu đầu giới thiệu chuyến đi.']],
de: 'Kể một việc con đã làm ở nhà, dùng các từ: đầu tiên, sau đó, cuối cùng.', goi: ['hoa', 'cham', 'noi', 'dai'] });
HOC({ i: 'v3ss', l: 3, p: 'van', t: 'So sánh cho sinh động', y: 'So sánh là đặt hai thứ giống nhau cạnh nhau. Người đọc sẽ hình dung ra ngay.',
mau: [['Mặt trăng tròn.', 'Đúng, nhưng chưa có gì đặc biệt.'], ['Mặt trăng tròn như cái đĩa.', 'Có từ như. Trăng và cái đĩa giống nhau ở chỗ tròn.'], ['Mặt trăng tròn như quả bóng ai đá lên trời.', 'Vẫn là so sánh, nhưng ngộ nghĩnh và mới lạ hơn vì con tự nghĩ ra.']],
meo: 'Tìm hai thứ giống nhau ở một điểm rồi nối bằng như, tựa, giống như, là. Hơn, chẳng bằng dùng để so hơn kém.', b: [
['Câu nào có so sánh?', ['Cây bàng như chiếc ô khổng lồ.', 'Cây bàng rất to.', 'Cây bàng ở giữa sân.'], 'Có từ như, so cây bàng với chiếc ô.'],
['Câu nào KHÔNG phải so sánh hai sự vật?', ['Như mọi ngày, em đi học.', 'Mắt mèo như hai hòn bi.', 'Tóc bà trắng như cước.'], 'Như mọi ngày chỉ nói việc vẫn làm, không so hai sự vật.'],
['“Tiếng ve kêu ran như ...” chọn gì hợp nhất?', ['dàn đồng ca mùa hè', 'chiếc lá', 'dòng nước lặng'], 'Tiếng ve đông và vang giống dàn đồng ca.'],
['“Hai bàn tay em bé ... búp măng.” điền từ nào?', ['như', 'và', 'nên'], 'Như là từ so sánh.'],
['Trong “Sương trắng như tấm khăn voan”, hai vật giống nhau ở điểm nào?', ['trắng', 'nặng', 'nóng'], 'Sương và khăn voan đều trắng, mỏng.'],
['Câu so sánh nào hợp lí nhất?', ['Cánh diều lượn như cánh chim.', 'Cánh diều nặng như hòn đá.', 'Cánh diều kêu như con mèo.'], 'Diều và chim đều lượn nhẹ trên trời.'],
['Câu nào hay và mới lạ hơn?', ['Mây như những chú cừu đang gặm cỏ trời.', 'Mây trắng như mây.', 'Mây rất là trắng.'], 'So với đàn cừu làm mây sống động, ngộ nghĩnh.']],
de: 'Viết 2 đến 3 câu tả một đồ vật trong phòng, có một hình ảnh so sánh do con tự nghĩ.', goi: ['hoa', 'cham', 'nhu', 'dai'] });
HOC({ i: 'v3gq', l: 3, p: 'van', t: 'Dùng năm giác quan', y: 'Tả không chỉ bằng mắt. Con còn có tai, mũi, lưỡi và làn da.', nhan: ['Mắt nhìn', 'Tai nghe', 'Mũi ngửi', 'Da chạm, lưỡi nếm'],
mau: [['Khu chợ rất đông người.', 'Mới dùng mắt.'], ['Khu chợ đông người, tiếng mời chào ríu rít.', 'Thêm tai: nghe tiếng mời chào.'], ['Khu chợ đông người, tiếng mời chào ríu rít, mùi bánh rán thơm lừng.', 'Thêm mũi: ngửi mùi bánh. Người đọc như đang đi chợ cùng con.']],
meo: 'Xoè năm ngón tay: thấy gì, nghe gì, ngửi gì, chạm gì, nếm gì.', hoi: 'Câu này tả bằng giác quan nào?', b: [
['Hoa sữa toả hương nồng nàn.', 2, 'Hương hoa thì dùng mũi.'], ['Tiếng sáo diều vi vu trên đê.', 1, 'Tiếng sáo thì dùng tai.'], ['Lá cờ đỏ thắm bay phấp phới.', 0, 'Màu sắc thì dùng mắt.'], ['Que kem mát lạnh, ngọt lịm.', 3, 'Mát lạnh, ngọt lịm là chạm và nếm.'], ['Gió mơn man trên má em.', 3, 'Gió chạm vào má.'], ['Mùi rơm mới ngai ngái.', 2, 'Mùi thì dùng mũi.'], ['Giọt mưa lộp độp trên tàu lá chuối.', 1, 'Lộp độp là tiếng mưa.'], ['Nắng vàng trải khắp sân.', 0, 'Màu nắng thì dùng mắt.']],
de: 'Tả bữa cơm nhà con bằng 3 đến 4 câu, dùng ít nhất ba giác quan.', goi: ['hoa', 'cham', 'gq', 'dai'] });
HOC({ i: 'v3xuc', l: 3, p: 'van', t: 'Nói cảm xúc cho thật', y: 'Đừng chỉ viết em rất vui. Hãy cho người đọc thấy khi vui, con làm gì, trong lòng thế nào.',
mau: [['Em rất vui.', 'Ai cũng viết được như thế.'], ['Em vui quá, nhảy cẫng lên.', 'Có hành động nhảy cẫng nên người đọc nhìn thấy niềm vui.'], ['Em nhảy cẫng lên, ôm chầm lấy mẹ, tim đập thình thịch.', 'Không cần chữ vui mà ai cũng biết em đang vui sướng.']],
meo: 'Vui, buồn, sợ, giận: mặt thế nào, tay chân làm gì, tim ra sao?', b: [
['Câu nào cho thấy bạn đang buồn mà không cần nói chữ buồn?', ['Nam cúi mặt, lặng lẽ di di mũi giày.', 'Nam rất buồn.', 'Nam buồn lắm.'], 'Dáng cúi mặt, lặng lẽ cho thấy nỗi buồn.'],
['Câu nào cho thấy em bé đang sợ?', ['Bé nép chặt sau lưng mẹ, tay run run.', 'Bé ngồi ăn kem.', 'Bé rất là sợ.'], 'Nép sau mẹ, tay run là dấu hiệu của nỗi sợ, đọc là thấy ngay.'],
['“Tim em đập rộn ràng, môi cứ mỉm cười.” Bạn đang thấy thế nào?', ['Vui sướng', 'Tức giận', 'Buồn ngủ'], 'Tim rộn ràng, miệng cười là vui.'],
['“Lan mím môi, mắt đỏ hoe.” Bạn đang thấy thế nào?', ['Muốn khóc', 'Buồn cười', 'Đói bụng'], 'Mắt đỏ hoe là sắp khóc.'],
['Câu nào kể tình cảm với bà thật nhất?', ['Mỗi lần xa bà, em lại ôm chiếc khăn còn thơm mùi trầu.', 'Em yêu bà rất nhiều nhiều.', 'Bà là người bà của em.'], 'Có chi tiết riêng nên tình cảm rất thật.'],
['Thành ngữ nào tả niềm vui sướng?', ['Vui như mở cờ trong bụng', 'Đứng ngồi không yên', 'Buồn như chấu cắn'], 'Mở cờ trong bụng là rất vui sướng.']],
de: 'Viết 3 câu kể lúc con vui nhất tuần này, nhưng không dùng chữ “vui”.', goi: ['hoa', 'cham', 'kovui', 'dai'] });
HOC({ i: 'v4nh', l: 4, p: 'van', t: 'Nhân hoá: cho vật biết nói', y: 'Nhân hoá là gọi, tả con vật, đồ vật, cây cối như con người.',
mau: [['Mặt trời lên.', 'Câu kể bình thường.'], ['Ông mặt trời lên.', 'Gọi mặt trời là ông, như gọi người.'], ['Ông mặt trời thức dậy, vươn vai chào ngày mới.', 'Thức dậy, vươn vai, chào là việc của người. Mặt trời trở nên gần gũi.']],
meo: 'Ba cách: gọi như người (bác, chị, chú), tả như người (vui, buồn, làm việc), trò chuyện như với người (Trâu ơi).', b: [
['Câu nào có nhân hoá?', ['Chị gió thì thầm với hàng cây.', 'Gió thổi mạnh qua cây.', 'Gió mát như nước.'], 'Gió được gọi là chị và biết thì thầm.'],
['Câu nào có nhân hoá?', ['Chiếc cặp sách đang nằm nghỉ trên bàn sau một ngày mệt nhoài.', 'Chiếc cặp sách màu xanh.', 'Cặp sách đặt trên bàn.'], 'Cặp sách biết nghỉ, biết mệt như người.'],
['“Trâu ơi ta bảo trâu này” nhân hoá bằng cách nào?', ['Trò chuyện với trâu như với người', 'Gọi trâu là bác', 'Tả trâu mặc áo'], 'Người nông dân trò chuyện với trâu.'],
['“Cây bàng trơ trụi” sửa thành nhân hoá, chọn câu nào?', ['Cây bàng co ro vì rét.', 'Cây bàng không có lá.', 'Cây bàng như cái cột.'], 'Co ro vì rét là cảm giác của người.'],
['Câu “Mây trắng như bông” dùng cách nào?', ['So sánh', 'Nhân hoá', 'Cả hai'], 'Có từ như, so mây với bông, không tả mây như người.'],
['“Bác nồi đồng hát bùng boong” cái gì được nhân hoá?', ['Nồi đồng', 'Tiếng hát', 'Người nấu cơm'], 'Nồi đồng được gọi là bác và biết hát.'],
['Câu nào nhân hoá hay và hợp lí?', ['Những chú ve đang luyện giọng cho buổi hoà ca.', 'Những con ve ở trên cây.', 'Ve kêu to như ve.'], 'Ve biết luyện giọng như ca sĩ, rất hợp với tiếng ve.']],
de: 'Tả một đồ dùng học tập bằng 3 đến 4 câu, làm cho nó biết nghĩ, biết nói như người.', goi: ['hoa', 'cham', 'nguoi', 'dai'] });
HOC({ i: 'v4lap', l: 4, p: 'van', t: 'Chữa lỗi lặp từ', y: 'Dùng mãi một từ, câu văn nghe mệt tai. Có hai cách chữa: bỏ bớt hoặc thay từ khác.',
mau: [['Con mèo nhà em rất đẹp. Con mèo có lông vàng. Con mèo hay bắt chuột.', 'Con mèo lặp ba lần, nghe nhàm.'], ['Con mèo nhà em rất đẹp. Chú có bộ lông vàng óng, lại hay bắt chuột.', 'Thay con mèo bằng chú. Gộp hai câu làm một. Đọc trôi hẳn.']],
meo: 'Đọc to bài viết. Tai nghe một từ lặp nhiều lần là chỗ cần chữa. Nhưng lặp có chủ ý để nhấn mạnh thì gọi là điệp ngữ, vẫn hay.', b: [
['“Bà em rất hiền. ... hay kể chuyện cho em.” Thay bà em bằng từ nào?', ['Bà', 'Nó', 'Chúng'], 'Bà ngắn gọn và lễ phép. Không dùng nó để nói về bà.'],
['“Chú chó Vện rất khôn. ... biết trông nhà.” Điền gì để khỏi lặp?', ['Chú', 'Chú chó Vện', 'Họ'], 'Chú thay cho chú chó Vện.'],
['Câu nào chữa tốt nhất? “Em thích hoa hồng vì hoa hồng thơm và hoa hồng đẹp.”', ['Em thích hoa hồng vì hoa thơm và đẹp.', 'Em thích hoa hồng vì hoa hồng thơm, hoa hồng đẹp.', 'Em thích hoa hồng hoa hồng.'], 'Bỏ bớt từ lặp mà ý vẫn đủ.'],
['Từ nào có thể thay cho “rất đẹp” khi tả cảnh sông núi?', ['hữu tình', 'ngon lành', 'chăm chỉ'], 'Hữu tình là đẹp và gợi cảm xúc.'],
['“Tre giữ làng, giữ nước, giữ mái nhà tranh.” Từ giữ lặp lại để làm gì?', ['Để nhấn mạnh', 'Vì viết nhầm', 'Vì thiếu từ'], 'Lặp có chủ ý để nhấn mạnh công lao của tre, đó là điệp ngữ.'],
['Đoạn nào ít lặp nhất?', ['Lan học giỏi. Bạn còn hát hay.', 'Lan học giỏi. Lan hát hay.', 'Lan học giỏi và Lan hát hay.'], 'Bạn thay cho Lan ở câu sau.']],
de: 'Viết 4 câu giới thiệu một người bạn, không lặp tên bạn quá hai lần.', goi: ['hoa', 'cham', 'lap', 'dai'] });
HOC({ i: 'v4mb', l: 4, p: 'van', t: 'Mở bài trực tiếp, gián tiếp', y: 'Mở bài trực tiếp nói ngay điều sẽ tả, sẽ kể. Mở bài gián tiếp dẫn từ chuyện khác vào.', nhan: ['Trực tiếp', 'Gián tiếp'],
mau: [['Nhà em có một con trâu rất khoẻ.', 'Nói ngay tới con trâu. Đây là mở bài trực tiếp.'], ['“Trâu ơi ta bảo trâu này.” Mỗi lần nghe bà đọc câu ca dao ấy, em lại nhớ con trâu của ông ngoại.', 'Mượn câu ca dao rồi mới dẫn tới con trâu. Đây là mở bài gián tiếp.']],
meo: 'Mở gián tiếp có ba cánh cửa: một câu ca dao, một kỉ niệm, một câu hỏi.', hoi: 'Mở bài này thuộc kiểu nào?', b: [
['Trường em có một cây phượng già.', 0, 'Giới thiệu ngay cây phượng.'], ['Tuổi thơ ai cũng có một góc nhỏ để nhớ. Với em, đó là gốc phượng già ở sân trường.', 1, 'Dẫn từ tuổi thơ rồi mới tới cây phượng.'], ['Bà ngoại là người em yêu quý nhất.', 0, 'Nói ngay tới bà ngoại.'], ['Có bao giờ bạn nghe tiếng chổi tre trong đêm chưa? Tiếng chổi ấy là của mẹ em, một cô công nhân quét rác.', 1, 'Mở bằng một câu hỏi, rồi mới tới mẹ.'], ['“Công cha như núi Thái Sơn.” Câu ca dao ấy luôn làm em nghĩ đến bố.', 1, 'Mở bằng ca dao rồi dẫn tới bố.'], ['Em sẽ tả chiếc đồng hồ báo thức của em.', 0, 'Nói thẳng điều sẽ tả.'], ['Sinh nhật tám tuổi, em mở hộp quà và reo lên. Trong hộp là chú gấu bông mà em sắp kể sau đây.', 1, 'Mở bằng một kỉ niệm.']],
de: 'Viết mở bài gián tiếp cho bài văn tả một người thân, có dùng một câu ca dao hoặc tục ngữ.', goi: ['hoa', 'cham', 'cadao', 'dai'] });
HOC({ i: 'v4doan', l: 4, p: 'van', t: 'Đoạn văn có câu chủ đề', y: 'Đoạn văn như một ngôi nhà. Câu chủ đề là mái nhà, các câu khác là cột đỡ mái.',
mau: [['Ông em rất yêu cây.', 'Đây là câu chủ đề, cho biết cả đoạn nói về điều gì.'], ['Ông em rất yêu cây. Sáng nào ông cũng ra vườn tỉa lá. Trời rét, ông còn quấn rơm quanh gốc cho cây đỡ lạnh.', 'Hai câu sau đều cho thấy ông yêu cây. Đoạn văn rất chặt chẽ.']],
meo: 'Viết xong, hỏi từng câu: câu này có nói về mái nhà không? Không thì bỏ ra.', b: [
['Câu chủ đề: “Mèo Mun rất tinh nghịch.” Câu nào hợp để viết tiếp?', ['Chú hay vờn cuộn len của bà.', 'Mẹ em nấu ăn ngon.', 'Trời hôm nay nắng.'], 'Vờn cuộn len cho thấy sự tinh nghịch.'],
['Câu nào lạc ý? Chủ đề: sân trường giờ ra chơi rất vui.', ['Bố em sửa xe máy.', 'Các bạn nữ nhảy dây.', 'Tiếng cười vang khắp sân.'], 'Bố sửa xe không liên quan tới sân trường.'],
['Đoạn có các câu: Bà dậy sớm nấu xôi. Bà vá áo cho em. Bà thức canh em ốm. Câu chủ đề nào hợp?', ['Bà luôn chăm lo cho em.', 'Bà em thích xem phim.', 'Em ăn xôi mỗi sáng.'], 'Các câu đều nói bà chăm sóc em.'],
['Câu chủ đề thường đứng ở đâu?', ['Đầu hoặc cuối đoạn', 'Chỉ ở giữa đoạn', 'Ở đoạn khác'], 'Đứng đầu để mở ý, đứng cuối để chốt ý.'],
['Câu chủ đề: “Mùa thu quê em thật đẹp.” Câu nào hợp nhất?', ['Trời cao xanh, hương cốm thoang thoảng khắp ngõ.', 'Em được mười điểm toán.', 'Mùa hè rất nóng.'], 'Trời xanh, hương cốm là vẻ đẹp của mùa thu.'],
['Chọn tục ngữ hợp để kết đoạn văn kể về bạn kiên trì tập viết.', ['Có công mài sắt, có ngày nên kim', 'Mau sao thì nắng, vắng sao thì mưa', 'Mèo khen mèo dài đuôi'], 'Câu này nói về lòng kiên trì.']],
de: 'Viết đoạn văn 4 đến 5 câu với câu chủ đề: “... là người em khâm phục nhất.”', goi: ['hoa', 'cham', 'cau4', 'dai'] });
HOC({ i: 'v5dn', l: 5, p: 'van', t: 'Điệp ngữ: lặp để ngân vang', y: 'Lặp vụng về là lỗi. Lặp có chủ ý, đúng chỗ, là điệp ngữ, làm câu văn ngân lên như nhạc.', nhan: ['Điệp ngữ hay', 'Lỗi lặp từ'],
mau: [['Em nhớ quê. Em nhớ con đê. Em nhớ mùi rơm.', 'Em nhớ được lặp lại, nỗi nhớ dồn dập hơn. Đó là điệp ngữ.'], ['Em có cái bút. Cái bút của em là cái bút màu xanh.', 'Cái bút lặp mà không thêm cảm xúc. Đó là lỗi lặp từ.']],
meo: 'Lặp mà thấy mạnh hơn, tha thiết hơn là điệp ngữ. Lặp mà thấy nhàm là lỗi.', hoi: 'Đây là điệp ngữ hay lỗi lặp?', b: [
['Mẹ là gió mát, mẹ là lời ru, mẹ là cả tuổi thơ con.', 0, 'Mẹ là lặp lại để nhấn mạnh tình yêu mẹ.'], ['Hôm qua em đi chơi, em chơi vui, em thích đi chơi.', 1, 'Đi chơi lặp mà ý không mạnh thêm.'], ['Yêu từng bờ ruộng, yêu từng lối mòn, yêu cả tiếng gà trưa.', 0, 'Yêu lặp lại, tình cảm tha thiết hơn.'], ['Chiếc xe của bố là chiếc xe cũ, chiếc xe ấy màu đen.', 1, 'Chiếc xe lặp lại, nên bỏ bớt.'], ['Đây con sông, đây bến nước, đây gốc đa già.', 0, 'Đây lặp lại như đang chỉ từng cảnh với niềm tự hào.'], ['Bạn Hà rất tốt, bạn Hà hay giúp bạn, bạn Hà là bạn em.', 1, 'Bạn Hà lặp nhiều, nên thay bằng bạn ấy.'], ['Cây rì rào, suối rì rào, cả khu rừng rì rào kể chuyện.', 0, 'Rì rào lặp lại, cả khu rừng như cùng cất tiếng.']],
de: 'Viết 3 đến 4 câu về nơi con yêu, có một từ được lặp lại có chủ ý.', goi: ['hoa', 'cham', 'diep', 'dai'] });
HOC({ i: 'v5kb', l: 5, p: 'van', t: 'Kết bài mở rộng', y: 'Kết bài không mở rộng chỉ nêu cảm nghĩ. Kết bài mở rộng nghĩ xa hơn: một bài học, một lời hứa, một điều mong ước.', nhan: ['Không mở rộng', 'Mở rộng'],
mau: [['Em rất yêu bà.', 'Nêu cảm nghĩ rồi dừng. Đây là kết bài không mở rộng.'], ['Em rất yêu bà. Nhớ lời ông cha “Ăn quả nhớ kẻ trồng cây”, em tự hứa sẽ chăm học để bà luôn vui.', 'Từ tình yêu bà nghĩ tới lòng biết ơn và một lời hứa. Đây là kết bài mở rộng.']],
meo: 'Sau câu cảm nghĩ, hỏi tiếp: vì thế mình sẽ làm gì? Mình học được điều gì?', hoi: 'Kết bài này thuộc kiểu nào?', b: [
['Em rất thích cây bàng.', 0, 'Chỉ nêu cảm nghĩ.'], ['Mai này lớn lên, đi đâu xa, em vẫn nhớ gốc bàng đã che mát tuổi thơ em.', 1, 'Nghĩ tới tương lai.'], ['Chuyến đi thật vui.', 0, 'Chỉ nêu cảm nghĩ.'], ['Chuyến đi cho em hiểu: đi một ngày đàng, học một sàng khôn.', 1, 'Rút ra bài học bằng tục ngữ.'], ['Đó là chú chó mà em yêu nhất.', 0, 'Chỉ nêu tình cảm.'], ['Nhìn dòng sông, em tự nhủ sẽ không bao giờ vứt rác xuống nước, để sông mãi trong xanh.', 1, 'Có lời hứa và mong ước.'], ['Em mong có thật nhiều người dám đứng ra giúp bạn như Nam, để không ai phải lẻ loi.', 1, 'Mở ra mong ước cho nhiều người.']],
de: 'Viết kết bài mở rộng cho bài văn tả ngôi trường, có một lời hứa hoặc một câu tục ngữ.', goi: ['hoa', 'cham', 'cadao', 'dai'] });
HOC({ i: 'v5tn', l: 5, p: 'van', t: 'Đưa tục ngữ, ca dao vào bài văn', y: 'Một câu tục ngữ đặt đúng chỗ làm bài văn sáng hẳn. Đặt sai chỗ thì lại thành gượng.',
mau: [['Bạn Hoa luyện chữ mỗi ngày nên chữ đẹp.', 'Ý tốt, nhưng câu còn thường.'], ['Bạn Hoa luyện chữ mỗi ngày. Có công mài sắt, có ngày nên kim, nay chữ bạn đẹp nhất lớp.', 'Tục ngữ nằm giữa việc làm và kết quả, rất tự nhiên.'], ['Ông bà ta dạy: “Có công mài sắt, có ngày nên kim”. Câu ấy thật đúng với bạn Hoa.', 'Cách thứ hai: dẫn lời ông bà, có dấu hai chấm và ngoặc kép.']],
meo: 'Mỗi bài chỉ cần một đến hai câu. Câu ấy phải hợp ý, và con phải hiểu nghĩa.', b: [
['Bài văn kể việc cả lớp góp quà cho vùng lũ. Câu nào hợp?', ['Lá lành đùm lá rách', 'Nước đến chân mới nhảy', 'Trăng quầng thì hạn, trăng tán thì mưa'], 'Câu này nói về việc giúp người khó khăn.'],
['Đoạn tả cánh đồng rộng. Thành ngữ nào hợp?', ['Thẳng cánh cò bay', 'Đầu voi đuôi chuột', 'Đứng ngồi không yên'], 'Thẳng cánh cò bay tả cánh đồng rất rộng.'],
['Bài văn tả cô giáo. Câu nào hợp để kết bài?', ['Không thầy đố mày làm nên', 'Mất bò mới lo làm chuồng', 'Mưa như trút nước'], 'Câu này nói về công ơn thầy cô.'],
['Câu nào dùng thành ngữ đúng?', ['Cả lớp chung lưng đấu cật dọn sạch sân trường.', 'Em ăn cơm chung lưng đấu cật.', 'Bông hoa chung lưng đấu cật.'], 'Chung lưng đấu cật là nhiều người cùng góp sức.'],
['Cách dẫn tục ngữ nào viết đúng dấu?', ['Bà dạy: “Lời chào cao hơn mâm cỗ”.', 'Bà dạy “Lời chào: cao hơn mâm cỗ.', 'Bà dạy, Lời chào cao, hơn mâm cỗ.'], 'Dấu hai chấm báo trước, ngoặc kép ôm câu tục ngữ.'],
['Bài văn ngắn mà chèn năm câu tục ngữ liền nhau thì sao?', ['Gượng, nên giữ một, hai câu', 'Càng nhiều càng hay', 'Phải thêm năm câu nữa'], 'Dùng ít mà đúng chỗ mới hay.'],
['“Nhà em ở ven sông. Phong cảnh ...” Thành ngữ nào hợp?', ['non xanh nước biếc', 'ba chìm bảy nổi', 'nước mắt cá sấu'], 'Non xanh nước biếc tả cảnh sông núi đẹp.']],
de: 'Kể một việc tốt con hoặc bạn đã làm (4 đến 5 câu), có một câu tục ngữ đặt đúng chỗ.', goi: ['hoa', 'cham', 'cadao', 'cau4'] });
HOC({ i: 'v5dan', l: 5, p: 'van', t: 'Lập dàn ý bốn bước', y: 'Trước khi xây nhà phải có bản vẽ. Trước khi viết văn phải có dàn ý.',
mau: [['Bước 1: Đọc kĩ đề, gạch chân từ quan trọng.', 'Đề “Tả một người thân lúc đang làm việc” thì từ quan trọng là người thân và đang làm việc.'], ['Bước 2: Ghi nhanh mọi ý nghĩ ra.', 'Chưa cần đẹp: bố đóng tủ, mồ hôi, tiếng búa, mùi gỗ, bố cười.'], ['Bước 3: Xếp ý vào ba phần.', 'Mở bài giới thiệu bố. Thân bài tả hình dáng, việc làm, tính nết. Kết bài nêu tình cảm.'], ['Bước 4: Chọn chỗ đặt hoa.', 'Chọn trước một hình ảnh so sánh, một câu tục ngữ và chỗ đặt chúng.']],
meo: 'Đọc đề, gom ý, xếp ý, đặt hoa. Viết xong thì đọc to để sửa.', b: [
['Đề: “Tả cơn mưa rào mùa hạ.” Từ quan trọng nhất là gì?', ['cơn mưa rào mùa hạ', 'tả', 'mùa'], 'Phải tả đúng mưa rào, đúng mùa hạ.'],
['Ý “Em yêu quý bác lao công” nên đặt ở phần nào?', ['Kết bài', 'Thân bài', 'Tên bài'], 'Tình cảm, suy nghĩ thường đặt ở kết bài.'],
['Ý “Bàn tay bác thoăn thoắt đưa chổi” nên đặt ở phần nào?', ['Thân bài', 'Mở bài', 'Kết bài'], 'Tả hoạt động nằm ở thân bài.'],
['Tả cơn mưa, trình tự nào hợp lí?', ['Trước mưa, trong mưa, sau mưa', 'Sau mưa, trước mưa, trong mưa', 'Trong mưa, trước mưa, sau mưa'], 'Theo thứ tự thời gian thì người đọc dễ theo dõi.'],
['Tả cây phượng theo thứ tự nào hợp lí?', ['Từ xa nhìn cả cây, lại gần xem gốc, cành, hoa', 'Hoa, rồi tên trường, rồi gốc', 'Chỉ tả một chiếc lá'], 'Tả bao quát trước, chi tiết sau.'],
['Viết xong bài, việc nào nên làm?', ['Đọc to lại để tìm chỗ vấp', 'Nộp ngay', 'Viết thêm cho đủ trang'], 'Đọc to giúp nghe ra chỗ lặp từ, câu cụt.']],
de: 'Lập dàn ý ngắn cho đề “Tả một cảnh đẹp quê em”: mở bài, thân bài, kết bài, mỗi phần một dòng.', goi: ['hoa', 'bophan', 'dai'] });
