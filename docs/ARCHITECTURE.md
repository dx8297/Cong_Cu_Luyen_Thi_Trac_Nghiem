[← Trang chủ](../README.md) · [Cài đặt](INSTALL.md)

# Kiến trúc

Một dự án Apps Script gắn với Sheet có hai phần được lưu ở hai thời điểm. Phiên bản triển khai phục vụ học sinh. Mã đang lưu trong trình chỉnh sửa phục vụ menu giáo viên và tác vụ định kỳ.

```mermaid
flowchart LR
    GV["Giáo viên"] --> A["Bảng điều khiển trong Sheets"]
    A --> S[("Ngân hàng, đề và nhật ký")]
    A --> F["Google Forms"]
    HS["Học sinh"] --> W["Web App học sinh"]
    HS --> F
    W -->|"Đọc đề và lưu kết quả"| S
    W -->|"Đồng bộ phản hồi"| F
    F -->|"Trình kích hoạt"| S
    W -->|"Tiến độ sổ tay"| L["Trình duyệt"]
```

| Thành phần | Trách nhiệm |
| --- | --- |
| [apps-script/Code.gs](../apps-script/Code.gs) | Khởi tạo Sheet, tạo Form, quản trị dữ liệu và đồng bộ |
| [apps-script/App.html](../apps-script/App.html) | Hộp thoại giáo viên, nhập xuất, sổ tay và thống kê |
| [web/Code.gs](../web/Code.gs) | Các hàm học sinh, kiểm tra lượt làm, chấm điểm và lưu bài |
| [apps-script/Thi.html](../apps-script/Thi.html) | Giao diện học sinh, đồng hồ, đánh dấu câu, ôn lại và lịch ôn |
| [apps-script/PdfEngine.html](../apps-script/PdfEngine.html) | Các mô-đun PDF.js đã nén |

## Khi học sinh nộp bài

1. Đường dẫn chứa mã đề. Máy chủ tra cấu hình, kiểm tra trạng thái Form và cấp mã lượt làm. Dữ liệu bắt đầu không chứa khóa đáp án.
2. Trong Focus Zen, kiểm tra một câu sẽ chốt lựa chọn. Thi thử sử dụng thời hạn trên máy chủ và bản nháp khi có.
3. Máy chủ kiểm tra câu, phương án, phiên bản đề và thời hạn rồi chấm. Khi có hàng đợi, hệ thống lưu biên nhận trước khi hiển thị điểm.
4. Web App yêu cầu đồng bộ lượt đã lưu. Trình kích hoạt định kỳ xử lý tiếp nếu trang bị đóng. Khi trạng thái chưa rõ, giáo viên cần đối chiếu Form và Sheet trước khi thao tác lại.
5. Nếu được xem lời giải, học sinh có thể tự ôn trên thiết bị bằng phần kết quả đã nhận.

## Giới hạn vận hành

- Một đề tối đa 100 câu. Kiểm thử mô phỏng không cho biết số học sinh có thể làm đồng thời. Hãy thử với quy mô lớp dự kiến và theo dõi hạn mức Apps Script trước buổi thi.
- Mất mạng, đóng tab hoặc trình duyệt ngừng chạy nền có thể ảnh hưởng tới việc tự nộp.
- Mặc định ẩn danh nên hệ thống không xác minh danh tính. Tên và MSSV nhập tay là thông tin tự khai.
- Giữ nguyên các trang ẩn lưu mã đề, cấu hình, hàng đợi và khóa đối chiếu. Ẩn trang không ngăn người đã có quyền truy cập tệp đọc dữ liệu.
- Chỉnh đồng bộ hai bản mã máy chủ khi thay đổi cấu trúc Sheet, tên trang nội bộ, định dạng mã lượt hoặc quy tắc chấm. Chạy lại `node tests/run.cjs` trước khi triển khai.
