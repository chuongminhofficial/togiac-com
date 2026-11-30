# Hướng dẫn Tích hợp Open REST API — Tố Giác Số (`togiac.com`)

Tài liệu này hướng dẫn các sàn thương mại điện tử, cổng thanh toán, ví điện tử, phần mềm quản lý bán hàng và bot cộng đồng tích hợp lớp cảnh báo gian lận giao dịch của **Tố Giác Số** chỉ trong vài phút.

---

## 1. Khởi tạo Khóa API (`tg_live_...`)

1. Truy cập cổng lập trình viên tại **[https://togiac.com/developers](https://togiac.com/developers)**.
2. Đăng nhập một chạm qua **CMSSO** (`oauth2.chuongminh.com`).
3. Nhập **Tên ứng dụng** và (tùy chọn) **Tên miền được phép**, sau đó nhấn **Tạo Khóa API mới**.
4. Sao chép chuỗi khóa `tg_live_...` ngay khi hiển thị lần đầu và lưu vào biến môi trường máy chủ (`TOGIAC_API_KEY`). Máy chủ Tố Giác Số chỉ lưu mã băm một chiều `SHA-256` nên sẽ không hiển thị lại khóa gốc.

> **Lưu ý bảo mật:** Luôn gọi Open API từ phía **Backend Server** của bạn (Node.js, PHP, Go, Python, Java...). Không nhúng trực tiếp `tg_live_...` vào mã JavaScript chạy trên trình duyệt công cộng.

---

## 2. Lựa chọn Endpoint Phù hợp

| Nhu cầu tích hợp | Endpoint khuyến nghị | Đặc điểm hiệu năng |
| :--- | :--- | :--- |
| **Cảnh báo tức thì ở bước Checkout / Chuyển khoản** | `GET /api/v1/open/check?value=...` | Nhẹ nhất, phản hồi `< 1 ms` từ chỉ mục băm mù `HMAC-SHA256` + Redis. |
| **Đối soát lô đơn hàng COD / Danh sách chi hộ** | `POST /api/v1/open/batch-check` | Gộp tối đa **50 định danh** trong 1 HTTP request duy nhất, tránh lỗi N+1. |
| **Hiển thị thẻ tóm tắt biên bản & phân trang** | `GET /api/v1/open/lookup?q=...&page=1` | Trả về `primary_dossier`, danh sách phổ biến và các hồ sơ liên quan. |
| **Đồng bộ luồng cảnh báo mới về Bot Zalo/Telegram/Discord** | `GET /api/v1/open/feed?filter=latest` | Hỗ trợ bộ lọc `latest`, `popular`, `images`. |
| **Gửi báo cáo gian lận từ hệ thống đối tác** | `POST /api/v1/open/reports` | Tự động mã hóa `AES-256-GCM` và đưa vào hàng đợi kiểm duyệt của Admin. |
| **Giám sát hạn mức khóa tích hợp** | `GET /api/v1/open/usage` | Xem số lượt gọi còn lại theo Phút (`RPM`), Ngày và Tháng. |

---

## 3. Khuyến nghị Xử lý Kết quả Giao diện (UX & Pháp lý)

1. **Tôn trọng quyền suy đoán vô tội & Cảnh báo lừa đảo tay ba (ABC):**
   - Khi `flagged === true`, nên hiển thị hộp thoại **Cảnh báo xác minh lại người thụ hưởng** thay vì khẳng định chủ tài khoản là tội phạm (vì kẻ gian có thể lợi dụng tài khoản của cửa hàng trung gian vô tình).
   - Cung cấp kèm liên kết biên bản gốc `https://togiac.com/ho-so/{latest_code}` và liên kết khiếu nại miễn phí `https://togiac.com/khieu-nai?code={latest_code}`.
2. **Thiết lập Timeout ngắn & Fail-Open an toàn:**
   - Đặt timeout HTTP ở mức `1500ms – 3000ms`. Nếu mạng gián đoạn tạm thời, không làm treo luồng thanh toán chính của người dùng.
3. **Tận dụng Bộ nhớ đệm cục bộ (Client-Side Cache):**
   - Có thể lưu đệm kết quả `check` trong Redis/Memory của ứng dụng đối tác với TTL `60–180 giây` để tiết kiệm quota ngày/tháng.
