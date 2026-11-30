# Chính sách Bảo mật & Công bố Lỗ hổng Có trách nhiệm (Security Policy)

**Tố Giác Số (`togiac.com`)** — Một sản phẩm của **Chương Minh Studio** — đặt an toàn dữ liệu cá nhân, tính toàn vẹn của bằng chứng giao dịch và quyền suy đoán vô tội của công dân làm trọng tâm kiến trúc.

---

## 1. Kiến trúc Bảo vệ Dữ liệu Cá nhân (Nghị định 13/2023/NĐ-CP)

| Lớp bảo vệ | Cơ chế kỹ thuật | Mục tiêu an toàn |
| :--- | :--- | :--- |
| **Tra cứu không lộ định danh gốc** | Băm mù một chiều `HMAC-SHA256` kèm khóa bí mật riêng (`Blind Index`) và `GIN (search_tokens)` | Cho phép kiểm tra khớp chính xác hoặc phân đoạn `< 1 ms` mà không lưu số tài khoản/CCCD/SĐT dạng văn bản thuần trên bảng chỉ mục công khai. |
| **Mã hóa dữ liệu lưu trữ (At-Rest)** | `AES-256-GCM` với nonce ngẫu nhiên độc lập trên từng bản ghi | Chỉ phục vụ đối soát pháp lý/khiếu nại có ghi nhận nhật ký kiểm toán (`audit_logs`) bất biến. |
| **Che khuất hiển thị công khai** | Tự động che khuất định danh (`1903****9999`, `0356***299`, `Trần Q*** K**`) | Ngăn thu thập dữ liệu cá nhân trái phép và bảo vệ nhân chứng gửi báo cáo. |
| **Xác thực Tập trung & Khóa API** | OAuth2 + CSRF `state` qua **CMSSO** (`oauth2.chuongminh.com`) · Khóa `X-API-Key` chỉ lưu băm `SHA-256` | Không lưu mật khẩu người dùng cục bộ; thu hồi phiên tức thì qua Webhook ký `HMAC-SHA256`. |
| **Chống Giả mạo & Vượt tải** | Stateless Front-Controller + Redis Lua Sliding-Window Rate Limiter + Go `Singleflight` | Chống tấn công DDoS/Cache Stampede và rò rỉ phiên người dùng trên bộ đệm CDN/Web Server. |

---

## 2. Báo cáo Lỗ hổng Bảo mật (Responsible Disclosure)

Nếu bạn phát hiện lỗ hổng bảo mật trên `https://togiac.com`, cổng API `https://api.l.lc/togiac` hoặc luồng xác thực tích hợp:

1. **Không công khai chi tiết khai thác (PoC)** lên GitHub Issues công cộng trước khi đội ngũ kỹ thuật phát hành bản vá.
2. Vui lòng gửi báo cáo chi tiết (bước tái hiện, URL/endpoint ảnh hưởng, mức độ tác động) qua:
   - Cổng liên hệ & đối soát bảo mật trên website: [https://togiac.com/phap-ly](https://togiac.com/phap-ly)
   - Hoặc mở **Private Security Advisory** trực tiếp trong mục **Security** của repository này.
3. **Cam kết phản hồi (SLA):**
   - Xác nhận tiếp nhận báo cáo: trong vòng **24 giờ**.
   - Đánh giá mức độ nghiêm trọng & triển khai bản vá nóng (Hotfix): **24–72 giờ** đối với lỗ hổng mức `High` / `Critical`.

---

## 3. Khiếu nại Nhầm lẫn Giao dịch & Lừa đảo Tay ba (ABC Scam)

Tố Giác Số **không thu bất kỳ khoản phí nào (0đ)** đối với việc gửi cảnh báo cũng như yêu cầu đính chính, giải trình hoặc gỡ thông tin bị mạo danh. Chủ thể hợp pháp vui lòng gửi trực tiếp tại [https://togiac.com/khieu-nai](https://togiac.com/khieu-nai) — tuyệt đối cảnh giác với mọi cá nhân tự xưng "dịch vụ gỡ bài thu phí".
