# pilot_001: 3 video thử (24/12/2026)

Mục đích: đánh giá cách phối, nhịp cắt và bố cục. **Chưa đăng, chưa được CEO duyệt.** Nguồn là phim Mỹ/Đức cũ, không phải video Trung Quốc.

| Video | Kiểu tóc theo thứ tự |
|---|---|
| `output/remix_01.mp4` | Kiểu Số 9, Búi Hy Lạp băng đô, Pixie xoăn, Vuốt cánh, Búi cao La Mã |
| `output/remix_02.mp4` | Tóc dài Ai Cập, Kiểu Vẹt, Phồng cao kẹp lọn, Búi thấp bọc lưới, Bob uốn lọn |
| `output/remix_03.mp4` | Xoăn đốm da báo, Uốn sóng lọn gáy, Búi Hy Lạp quấn khăn, Xoăn ngắn bồng, Nam rẽ ngôi |

Nguồn (nhãn "Public Domain" theo dữ liệu Prelinger Archives; Internet Archive không bảo đảm tình trạng bản quyền):
[Much Ado About Hair-Dos](https://archive.org/details/MuchAdoA1950), [Hair Dress Through the Ages](https://archive.org/details/HairDres1950), [Barbers](https://archive.org/details/Barbers1959).
File nguồn tải từ bộ dữ liệu `davanstrien/prelinger-archives-open` trên Hugging Face (`data/<tên file>`), không lưu trong repo.

Tên kiểu: "Số 9", "Parakeet", "Swept-Wing" theo mô tả phim; các tên còn lại do Claude đặt theo hình. Nhạc nền do `tools/remix.py` tự sinh.

Dựng lại: `python3 tools/remix.py render data/projects/pilot_001/plan.json <thư mục nguồn> <thư mục ra>`, rồi `qa` để kiểm.
