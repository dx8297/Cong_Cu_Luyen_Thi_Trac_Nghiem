[← Trang chủ](../README.md) · [Cài đặt](INSTALL.md)

# Tổ chức một buổi ôn tập

## Giáo viên chuẩn bị câu hỏi

Mở **Luyện thi → Ngân hàng câu hỏi · Nhập / xuất**. Chọn một trong ba tệp [CSV](../examples/questions.csv), [JSON](../examples/questions.json) hoặc [TXT](../examples/questions.txt). Cả ba chứa cùng một câu. Chỉ nhập một tệp để tránh trùng mã `VD001`. Xem trước, sửa lỗi nếu có và xác nhận nhập.

| Trường | Quy tắc |
| --- | --- |
| Mã câu | Duy nhất, từ 1 đến 50 chữ hoặc số, có thể dùng gạch ngang và gạch dưới |
| Môn học, chủ đề | Bắt buộc có môn. Đặt chủ đề nhất quán để lọc đề và gắn bài đọc. |
| Độ khó | Dễ, Trung bình hoặc Khó |
| Câu hỏi, phương án | Có 2–6 lựa chọn liên tiếp từ A, không trùng nội dung |
| Đáp án | Một chữ cái như `B`, hoặc danh sách như `A,C` cho câu chọn nhiều |
| Điểm | Số nguyên từ 1 đến 100 |
| Giải thích | Tối đa 2.000 ký tự. Nêu vì sao đúng, tránh chỉ nói “chọn B” khi đề có trộn đáp án. |
| Sử dụng | Dùng `true` để đưa vào đề, `false` để tạm ẩn |

Mỗi lần nhập tối đa 6 MB và 2.000 câu. Dùng UTF-8 để giữ dấu tiếng Việt. Trong CSV, đặt giá trị có dấu phẩy trong ngoặc kép. Giữ nguyên tiêu đề cột của tệp mẫu.

Nếu đã có tài liệu, mục prompt trong hộp nhập hỗ trợ chuyển bộ câu hỏi có sẵn hoặc tạo câu mới theo nội dung. Bạn chủ động sao chép prompt sang công cụ AI đã chọn. Kiểm tra câu, đáp án và quyền chia sẻ tài liệu trước khi nhập.

## Tạo lộ trình đọc

1. Mở **Sổ tay** và chọn PDF trên máy. Tệp tối đa 160 MB. PDF lớn có thể tốn bộ nhớ trên điện thoại.
2. Chia tài liệu thành đoạn ngắn. Mỗi bài nên có một mục tiêu, ý chính và một câu tự kiểm tra. Có thể lưu tối đa 120 buổi, với tối đa 30 câu luyện mỗi buổi.
3. Chọn đúng môn và chủ đề, chỉnh văn bản trích xuất rồi xem trước. Tài liệu quét ảnh có thể cần bổ sung nội dung thủ công.
4. Lưu và mở quyền xem khi sẵn sàng. Chỉ gửi liên kết sổ tay. Người đọc có thể chọn bản PDF phù hợp trên máy để xem trang gốc.

## Học sinh luyện tập

Chọn **Học tiếp** để trở lại bài. Gõ từ khóa không dấu, lưu bài cần nhớ và bấm **Chấm bài** khi hoàn tất phần tự kiểm tra. Lịch ôn theo tỷ lệ câu đúng của bài đọc.

| Kết quả | Mốc gợi ý |
| --- | --- |
| Dưới 80% | Trong ngày |
| Từ 80% đến dưới 100% | Ngày mai |
| Đúng toàn bộ | Sau 3 ngày |
| Tiếp tục đúng toàn bộ khi đã đến hạn | Lần lượt sau 7, 14 và 30 ngày |

Lịch ôn và bài đã lưu gắn với trình duyệt. Nếu bị chặn lưu trữ, tiến độ chỉ tồn tại trong phiên. Luyện riêng câu sai không ghi thêm bài nộp. Khi mất mạng lúc nộp, giữ nguyên trang và dùng **Nộp lại** sau khi kết nối trở lại.

## Đọc kết quả

Trong **Bài nộp**, chọn đề rồi mở **Câu cần củng cố**. Ví dụ, một câu có 10 lượt, 3 lượt sai và 2 lượt bỏ trống sẽ hiển thị 50%. Hai lượt có thứ tự câu khác nhau vẫn được gộp nếu nội dung và thang điểm giống nhau. Kiểm tra chi tiết nếu các câu có cùng phần dẫn nhưng phương án khác nhau.

Trước khi dọn dẹp, xuất dữ liệu cần giữ. Xóa nhật ký, xóa câu trong ngân hàng và chuyển Form vào Thùng rác là các thao tác riêng. Hãy xem kỹ phạm vi trước khi xác nhận.
