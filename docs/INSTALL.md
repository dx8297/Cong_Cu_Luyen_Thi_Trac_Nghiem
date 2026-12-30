[← Trang chủ](../README.md) · [Hướng dẫn sử dụng](GUIDE.md) · [Kiến trúc](ARCHITECTURE.md)

# Cài đặt trên một Google Sheet mới

Bạn cần một tài khoản có thể tạo Google Sheet, Google Form và triển khai ứng dụng web Apps Script. Hãy dùng một Sheet trống, riêng tư. Nếu tổ chức giới hạn việc chia sẻ, chọn phạm vi mà quản trị viên cho phép.

> [!IMPORTANT]
> Hai thư mục chứa hai phiên bản **của cùng một tệp**. Trình tự cài là lưu bản học sinh, tạo bản triển khai theo phiên bản, sau đó đưa mã giáo viên trở lại trình chỉnh sửa. Chỉ giữ một tệp `.gs` trong dự án. Không triển khai bản giáo viên cho học sinh.

## 1. Chuẩn bị bốn tệp

Tạo Google Sheet, đặt tên **CÔNG CỤ LUYỆN THI TRẮC NGHIỆM**, chọn **Tiện ích mở rộng → Apps Script**. Đổi tên dự án và lưu. Dán nội dung các tệp dưới đây. Khi thêm HTML, nhập tên không có đuôi `.html` để trình chỉnh sửa tự thêm.

| Tệp trong trình chỉnh sửa | Nguồn ở bước này | Vai trò |
| --- | --- | --- |
| `Mã.gs` hoặc `Code.gs` có sẵn | [web/Code.gs](../web/Code.gs) | Các hàm Web App học sinh |
| `Thi.html` | [Thi.html](../apps-script/Thi.html) | Làm đề và học lý thuyết |
| `App.html` | [App.html](../apps-script/App.html) | Giao diện trong Sheet |
| `PdfEngine.html` | [PdfEngine.html](../apps-script/PdfEngine.html) | Đọc PDF trên trình duyệt |

Trên GitHub, có thể tải cả kho bằng **Code → Download ZIP**, giải nén và mở từng tệp bằng trình soạn thảo văn bản. Nếu sao chép từ trang tệp, dùng **Raw** để tránh sao chép số dòng. Giữ nguyên hai khối dữ liệu trong tệp đọc PDF.

## 2. Phát hành bản học sinh

1. Lưu dự án. Chọn **Triển khai → Tùy chọn triển khai mới** rồi chọn loại **Ứng dụng web**.
2. Chọn chạy dưới tài khoản người triển khai để học sinh không cần quyền xem Sheet. Chọn đối tượng truy cập phù hợp. Nếu lớp cần làm ẩn danh và tài khoản hỗ trợ, chọn **Bất kỳ ai**.
3. Kiểm tra quyền, triển khai và sao chép địa chỉ Web App kết thúc bằng `/exec`.
4. Mở **Cài đặt dự án → Thuộc tính tập lệnh**. Thêm thuộc tính `TN_WEB` với giá trị là địa chỉ vừa sao chép và lưu. Không thêm khoảng trắng, mã đề hoặc tham số.

Ví dụ cấu trúc địa chỉ là `https://script.google.com/macros/s/DEPLOYMENT_ID/exec`. Hãy thay bằng địa chỉ thực tế của bạn. Địa chỉ gốc chưa có đề nên không dùng để gửi cho lớp.

## 3. Bật bảng điều khiển giáo viên

1. Trong trình chỉnh sửa, thay toàn bộ nội dung tệp `.gs` hiện có bằng [apps-script/Code.gs](../apps-script/Code.gs). Giữ ba tệp HTML. Bấm **Lưu**, giữ nguyên phiên bản Web App đã phát hành.
2. Chọn hàm `caiDat` và bấm **Chạy** bằng tài khoản sở hữu Sheet. Hãy đọc các quyền Google yêu cầu. Mã quản trị dùng Drive để sao chép mẫu, kiểm tra thời điểm sửa và đưa các Form đã chọn vào Thùng rác. Quyền Drive được yêu cầu rộng hơn phạm vi các Form được thao tác.
3. Tải lại Sheet. Chọn **Luyện thi → Kết nối Web App**, sau đó **Luyện thi → Định dạng lại các trang**. Có bốn trang ban đầu và 12 câu mẫu. Trang **Lộ trình** xuất hiện khi lưu sổ tay đầu tiên.
4. Mở **Luyện thi → Bảng điều khiển** để tạo đề.

![Bảng điều khiển tạo đề](images/teacher.jpg)

## 4. Kiểm tra trước khi phát đề

- [ ] Tạo đề thử gồm 5 câu mẫu, với họ tên, MSSV, email và giới hạn tài khoản đều tắt.
- [ ] Mở **Web App · HS** bằng một cửa sổ riêng. Kiểm tra ba chế độ, chọn thử đáp án và nộp một bài mẫu.
- [ ] Xem điểm rồi kiểm tra **Bài nộp**. Nếu đồng bộ còn chờ, xem lại sau lần quét định kỳ hoặc bấm đồng bộ trong nhật ký.
- [ ] Kiểm tra riêng **Form · HS**. Giữ **Form · GV** trong phạm vi người quản trị.
- [ ] Với sổ tay, thử mở và thu hồi quyền xem trên một lộ trình mẫu trước khi đưa tài liệu thật lên.

## Cấu hình trả điểm cho Google Forms

Web App tự chấm và hiển thị điểm khi đã lưu kết quả. Nếu muốn các Google Form mới dùng chung cấu hình trả điểm, tạo một Form mẫu trống trong Drive. Bật chế độ bài kiểm tra, đặt công bố điểm ngay sau khi nộp và hiển thị giá trị điểm. Giữ mẫu chưa xuất bản, không câu hỏi và không phản hồi.

Lưu mã Form mẫu, tức phần giữa `/d/` và `/edit` của đường dẫn chỉnh sửa, vào thuộc tính tập lệnh `TN_MAU63`. Hệ thống sẽ sao chép mẫu khi tạo đề tiếp theo. Khi bỏ trống thuộc tính này, hãy kiểm tra cài đặt điểm trong từng Google Form. Nút **Xem điểm** phụ thuộc giao diện Google Forms.

## Nâng cấp và xử lý lỗi

Khi cập nhật Web App, sao lưu dự án, dùng lại bước 1 với bản học sinh rồi chọn **Triển khai → Quản lý tùy chọn triển khai → Chỉnh sửa → Phiên bản mới** trên bản triển khai hiện có. Cuối cùng khôi phục mã quản trị ở bước 3 và lưu. Tránh tạo URL mới nếu các lớp vẫn đang dùng đề cũ.

| Hiện tượng | Kiểm tra |
| --- | --- |
| Không có menu Luyện thi | Mã quản trị phải được lưu trong dự án mở từ Sheet. Chạy `caiDat` rồi tải lại Sheet. |
| Báo thiếu TN_WEB | Kiểm tra đúng thuộc tính tập lệnh, đúng đuôi `/exec`, sau đó kết nối lại. |
| Không mở được đề | Dùng liên kết có mã đề trong nhật ký, kiểm tra Form còn nhận bài và phạm vi truy cập. |
| Chuyển sang Google Forms | Kiểm tra tùy chọn thu email hoặc giới hạn một lượt theo tài khoản. |
| Sửa Form nhưng đề chưa đổi | Chọn dòng đề trong **Nhật ký tạo Form** rồi chọn **Luyện thi → Cập nhật đề Web sau khi sửa Form**. Nếu đổi số câu hoặc tổng điểm, tạo đề mới. |
| PDF không hiện chữ | Bản quét có thể thiếu lớp văn bản. Chia theo trang và nhập ý chính trước khi mở sổ tay. |

## Tài liệu Google

[Web App](https://developers.google.com/apps-script/guides/web) · [Quản lý phiên bản](https://developers.google.com/apps-script/concepts/deployments) · [Thuộc tính tập lệnh](https://developers.google.com/apps-script/guides/properties) · [Bài kiểm tra trong Forms](https://support.google.com/docs/answer/7032287?hl=vi) · [Hạn mức](https://developers.google.com/apps-script/guides/services/quotas)
