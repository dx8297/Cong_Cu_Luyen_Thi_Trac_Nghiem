<div align="center">
  <img src="docs/images/banner.png" width="100%" alt="CÔNG CỤ LUYỆN THI TRẮC NGHIỆM — Đọc từng bài. Thi thử. Ôn lại câu sai.">
  <p><strong>Google Apps Script</strong> &nbsp;·&nbsp; <strong>Google Sheets</strong> &nbsp;·&nbsp; <strong>Google Forms</strong></p>
  <p><a href="docs/INSTALL.md"><b>Cài đặt</b></a> &nbsp; / &nbsp; <a href="docs/GUIDE.md">Hướng dẫn sử dụng</a> &nbsp; / &nbsp; <a href="examples/">Tệp mẫu</a> &nbsp; / &nbsp; <a href="docs/ARCHITECTURE.md">Kiến trúc</a> &nbsp; / &nbsp; <a href="LICENSE">MIT</a></p>
</div>

# CÔNG CỤ LUYỆN THI TRẮC NGHIỆM

Giáo viên tạo đề và theo dõi kết quả ngay trong Google Sheets. Học sinh mở một đường dẫn để đọc từng bài ngắn, thi thử có đếm giờ hoặc luyện lại các câu vừa sai.

**Thử với 12 câu mẫu** về mạng máy tính và mạch số. Sau khi [cài đặt](docs/INSTALL.md), mở **Luyện thi → Bảng điều khiển → Tạo đề**, giữ cấu hình 5 câu ẩn danh rồi chọn **Tạo Form**. Mở liên kết **Web App · HS** để trải nghiệm đủ ba chế độ.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/exam-dark.jpg">
  <img src="docs/images/exam-light.jpg" width="100%" alt="Trang học sinh với ba lựa chọn Luyện tập, Thi thử và Focus Zen">
</picture>

<sub>Ảnh chụp một đề 10 câu có bật họ tên và MSSV. Bản cài mới mặc định ẩn danh. Xem giao diện <a href="docs/images/exam-light.jpg">sáng</a> hoặc <a href="docs/images/exam-dark.jpg">tối</a>.</sub>

## Hôm nay bạn muốn học thế nào?

| Chế độ | Khi nào nên dùng? | Cách học |
| --- | --- | --- |
| **Luyện tập** | Muốn hiểu vì sao mình sai | Làm theo nhịp riêng, xem điểm sau khi nộp và đọc lời giải nếu được phép. |
| **Thi thử** | Muốn tập phân bổ thời gian | Theo dõi đồng hồ, đánh dấu câu khó và quay lại các câu còn trống. Giữ trang mở để tự nộp khi hết giờ. |
| **Focus Zen** | Muốn kiểm tra ngay từng câu | Chọn đáp án rồi bấm kiểm tra để chốt câu đó. Có thể mở nhạc từ thiết bị. |

Khi đề cho xem đáp án, bạn có thể **luyện riêng câu sai, câu bỏ trống hoặc câu đã đánh dấu**. Ví dụ, nếu sai 3 câu trong đề 20 câu, bạn chỉ cần ôn lại 3 câu đó. Các vòng ôn tiếp theo giữ lại những câu vẫn sai. Điểm đã nộp được giữ nguyên.

## Từ tài liệu đến bài tự kiểm tra

Giáo viên chọn PDF, chia tài liệu thành nhiều bài, kiểm tra nội dung rồi gắn câu hỏi theo môn và chủ đề. Học sinh có thể tìm không dấu, lưu bài, đọc tiếp phần còn dang dở và xem lịch ôn theo kết quả.

[![Sổ tay kiến thức với mục lục, tiến độ từng phần và nút học tiếp](docs/images/handbook.jpg)](docs/GUIDE.md)

<sub>Ảnh minh họa từ một môn học đã cấu hình. Tài liệu, lộ trình và ngân hàng riêng của môn này không đi kèm mã nguồn.</sub>

## Một nơi quản lý đề và kết quả

[![Bảng điều khiển trong Sheets với bộ lọc môn, chủ đề, độ khó và tóm tắt đề](docs/images/teacher.jpg)](docs/INSTALL.md)

- **Ngân hàng câu hỏi** hỗ trợ nhập, xuất và kiểm tra dữ liệu [CSV](examples/questions.csv), [JSON](examples/questions.json) hoặc [TXT](examples/questions.txt).
- **Tạo đề** cho phép lọc câu, rút ngẫu nhiên, xáo trộn từng lượt trên Web App và chọn thông tin cần thu.
- **Đề đã tạo** lưu ba liên kết riêng cho Web App học sinh, Google Form học sinh và Form chỉnh sửa của giáo viên.
- **Bài nộp** hiển thị lựa chọn từng câu. Mục **Câu cần củng cố** xếp theo tỷ lệ sai và bỏ trống.
- **Dọn dẹp** cho phép chọn dữ liệu cần xóa và chuyển Form đủ điều kiện vào Thùng rác.

> [!IMPORTANT]
> Chỉ chia sẻ đường dẫn dành cho học sinh. Giữ riêng Sheet, mã dự án đang dùng, Form chỉnh sửa và PDF gốc. Quyền truy cập một sổ tay bao gồm nội dung bài đọc bạn đã mở cho học sinh.

## Tự triển khai

1. Tạo một Google Sheet trống và mở Apps Script từ Sheet.
2. Tạo các tệp HTML, triển khai [mã học sinh](web/Code.gs) và lưu địa chỉ `/exec` vào thuộc tính `TN_WEB`.
3. Đổi nội dung **cùng tệp** `.gs` sang [mã quản trị](apps-script/Code.gs), lưu, chạy `caiDat` rồi kết nối Web App từ Sheet.

**[Xem hướng dẫn từng bước và cách xử lý lỗi →](docs/INSTALL.md)**

Không tạo hai tệp `Code.gs` cùng lúc. Bản Web App của học sinh và mã quản trị chạy ở hai phiên bản của cùng dự án. Google Forms có giao diện và cài đặt công bố điểm riêng.

## Phát triển

Các kiểm thử mô phỏng dịch vụ Google bằng Node.js, chạy độc lập với tài khoản và dữ liệu thật.

```sh
node tests/run.cjs
```

[Kiến trúc và luồng dữ liệu](docs/ARCHITECTURE.md) · [Đóng góp](CONTRIBUTING.md) · [Quyền riêng tư](SECURITY.md) · [Thay đổi phiên bản](CHANGELOG.md)

## Giấy phép

Mã nguồn của dự án sử dụng [MIT](LICENSE). Bộ đọc PDF.js của Mozilla giữ [giấy phép Apache 2.0](docs/LICENSE-PDFjs.txt). Xem [ghi nhận thành phần bên thứ ba](THIRD_PARTY_NOTICES.md).
