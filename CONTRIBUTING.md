# Đóng góp

1. Mô tả tình huống người dùng gặp phải và kết quả mong đợi. Dùng các [tệp mẫu](examples/) để tái hiện.
2. Tách mỗi thay đổi thành một nhánh. Khi thay đổi quy tắc chấm hoặc dữ liệu dùng chung, kiểm tra cả hai tệp `Code.gs`.
3. Từ thư mục gốc, chạy `node tests/run.cjs` bằng Node.js 22 hoặc 24. Các kiểm thử dùng thư viện tích hợp và mô phỏng dịch vụ Google. Không cần cài gói npm hoặc đăng nhập.
4. Nếu thay đổi giao diện, thử màn hình hẹp, nền sáng, nền tối, bàn phím và tiếng Việt có dấu. Khi thay đổi tương tác với Google, kiểm tra thêm trên Sheet thử riêng.
5. Gửi pull request kèm kết quả kiểm thử và ảnh đã loại bỏ thông tin riêng.

Không đưa bản xuất cá nhân, dữ liệu lớp học, tệp cấu hình tài khoản hoặc PDF gốc vào Git. Đọc [hướng dẫn quyền riêng tư](SECURITY.md) trước khi báo lỗi.
