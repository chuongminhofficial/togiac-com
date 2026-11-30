<div align="center">

# Tố Giác Số (`togiac.com`)

**Cổng Tìm kiếm Cộng đồng Tra cứu Cảnh báo Lừa đảo Giao dịch & Xác minh Hồ sơ Uy tín tại Việt Nam**  
*Một sản phẩm của **Chương Minh Studio***

[![Website Chính thức](https://img.shields.io/badge/Website-togiac.com-1a73e8?style=flat-square&logo=googlechrome&logoColor=white)](https://togiac.com)
[![Landing Giới thiệu](https://img.shields.io/badge/Landing_Page-Live_Preview-137333?style=flat-square&logo=githubpages&logoColor=white)](https://chuongminhofficial.github.io/togiac-com/)
[![Open REST API](https://img.shields.io/badge/Open_API-v1_REST_JSON-0f172a?style=flat-square&logo=openapiinitiative&logoColor=white)](https://togiac.com/developers)
[![CMSSO OAuth2](https://img.shields.io/badge/Auth-CMSSO_OAuth2-4f46e5?style=flat-square)](https://oauth2.chuongminh.com)
[![License: MIT](https://img.shields.io/badge/SDK_%26_Docs-MIT-2563eb?style=flat-square)](./LICENSE)

[Mở Cổng Tra cứu](https://togiac.com) · [Danh bạ Thành viên Uy tín](https://togiac.com/thanh-vien-uy-tin) · [Gửi Cảnh báo](https://togiac.com/gui-to-giac) · [Khiếu nại 0đ](https://togiac.com/khieu-nai) · [Đăng ký Khóa API](https://togiac.com/developers)

</div>

---

> **Thông báo Kho lưu trữ Công khai (Public Companion Repository):**  
> Repository này lưu trữ **Landing Page giới thiệu chính thức**, **Đặc tả OpenAPI 3.1 (`docs/openapi.yaml`)**, **Hướng dẫn tích hợp** và **Bộ ví dụ Client SDK đa ngôn ngữ** của nền tảng **Tố Giác Số (`https://togiac.com`)**.  
> Mã nguồn lõi máy chủ chấm điểm rủi ro, kho lưu trữ bằng chứng mã hóa `AES-256-GCM` và hệ thống điều phối nội bộ thuộc quyền sở hữu trí tuệ riêng của **Chương Minh Studio**.

---

## Tổng quan Nền tảng

**Tố Giác Số (`togiac.com`)** được thiết kế theo triết lý tối giản, tốc độ cao và chuẩn mực của một công cụ tìm kiếm cộng đồng chuyên biệt, giúp người dân và doanh nghiệp Việt Nam kiểm tra chéo **5 giây trước mỗi giao dịch chuyển tiền**:

- **Tra cứu Đa định danh & Giải mã VietQR:** Nhận diện tự động số tài khoản ngân hàng (kèm mã BIN/Ngân hàng Việt Nam), số điện thoại, CCCD 12 số, tên miền nghi vấn phishing/APK độc hại, mã biên bản `TG-...` hoặc tải ảnh chụp biên lai / quét Camera tách chuỗi EMVCo VietQR trực tiếp trên trình duyệt.
- **Danh bạ Thành viên & Đối tác Xác thực Tích xanh (`/thanh-vien-uy-tin`):** Hồ sơ công khai dành cho chuyên gia an ninh mạng, luật sư tư vấn, kiểm định viên chứng từ và đối tác phi lợi nhuận — tích hợp ảnh bìa thương hiệu, bộ sưu tập hình ảnh hoạt động, xác thực tên miền chính chủ và mã QR định danh chống giả mạo Zalo/Telegram.
- **Bảo vệ Dữ liệu Cá nhân theo Nghị định 13/2023/NĐ-CP:** Băm mù một chiều `HMAC-SHA256` (`Blind Index`) để tra cứu khớp chính xác mà không lộ định danh gốc; mã hóa `AES-256-GCM` ở tầng lưu trữ; tự động che khuất thông tin cá nhân của nhân chứng trên giao diện công khai.
- **Đối soát Khiếu nại & Chống Lừa đảo Tay ba (ABC) 100% Miễn phí (0đ):** Tiếp nhận giải trình trực tuyến và xử lý đính chính trong vòng **24–48 giờ**, không qua bất kỳ trung gian thu phí nào.
- **Kiến trúc Chịu tải Cao (`< 0.3 ms`):** Kết hợp OpenLiteSpeed Stateless Frontend + Go `Singleflight` + 32-Shard RAM Cache (L1) + Redis 7 (L2) + PostgreSQL Covering Index-Only Scan.

---

## Kiến trúc Hệ thống & Luồng Truy vấn Tốc độ Cao

```mermaid
flowchart LR
    U["Người dùng / Đối tác API"] --> OLS["OpenLiteSpeed Stateless Web\n& BFF Proxy (togiac.com)"]
    U --> GW["Go 1.22+ API Gateway\n(api.l.lc/togiac)"]
    OLS --> GW
    GW --> SF["Singleflight + 32-Shard L1 RAM\n& Redis 7 RESP2 Cache (L2)"]
    SF --> PG["PostgreSQL Blind-Hash\nCovering Index + AES-256-GCM"]
    GW --> R2["Cloudflare R2 Evidence Vault\n(AWS SigV4 · Redacted Media)"]
    OLS <--> SSO["CMSSO OAuth2 Single Sign-On\n(oauth2.chuongminh.com)"]
```

---

## Bắt đầu Nhanh với Open REST API (`v1`)

Lập trình viên có thể khởi tạo khóa `tg_live_...` miễn phí sau khi đăng nhập CMSSO tại **[https://togiac.com/developers](https://togiac.com/developers)**.

### 1. Kiểm tra nhanh định danh ở bước Thanh toán (`GET /api/v1/open/check`)

```bash
curl -sS "https://api.l.lc/togiac/api/v1/open/check?value=190368889999" \
  -H "X-API-Key: tg_live_YOUR_API_KEY" \
  -H "Accept: application/json"
```

Phản hồi JSON mẫu (`< 1 ms`):

```json
{
  "entity_type": "bank_account",
  "identifier_masked": "1903****9999",
  "flagged": true,
  "risk_level": "scam",
  "approved_reports": 1,
  "latest_code": "TG-DEMO-101A",
  "total_amount_vnd": 48500000
}
```

### 2. Đối soát hàng loạt tối đa 50 định danh (`POST /api/v1/open/batch-check`)

```bash
curl -sS -X POST "https://api.l.lc/togiac/api/v1/open/batch-check" \
  -H "X-API-Key: tg_live_YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"values":["190368889999","0356123299","dichvucong-capnhat-vneid.com"]}'
```

### 3. Danh mục Endpoint Mở

| Phương thức | Đường dẫn | Mô tả chức năng |
| :---: | :--- | :--- |
| `GET` | `/api/v1/open/check?value=...` | Kiểm tra nhanh 1 định danh (`flagged`, `risk_level`, `latest_code`, tổng thiệt hại). |
| `POST` | `/api/v1/open/batch-check` | Kiểm tra lô từ `1` đến `50` định danh trong một JSON request duy nhất. |
| `GET` | `/api/v1/open/lookup?q=...&page=1` | Tra cứu chi tiết chuẩn SERP kèm biên bản chính và danh sách liên quan có phân trang. |
| `GET` | `/api/v1/open/dossiers/{code}` | Truy xuất chi tiết biên bản cảnh báo đã duyệt công khai theo mã `TG-...`. |
| `GET` | `/api/v1/open/feed?filter=latest` | Đồng bộ luồng cảnh báo mới nhất (`latest`), phổ biến (`popular`) hoặc có hình ảnh (`images`). |
| `POST` | `/api/v1/open/reports` | Gửi báo cáo gian lận từ nền tảng đối tác vào hàng đợi xét duyệt của Quản trị viên. |
| `GET` | `/api/v1/open/usage` | Tra cứu hạn mức `RPM`, quota ngày/tháng và số lượt đã sử dụng của khóa API. |

---

## Cấu trúc Thư mục Repository Công khai

```text
togiac-com/
├── index.html                  # Giao diện Landing Page giới thiệu chính thức (HTML5 thuần)
├── assets/
│   ├── landing.css             # Hệ thống Design Tokens Sáng/Tối & Bố cục Responsive CSS3
│   ├── landing.js              # Mô phỏng tra cứu trực tiếp & Trình chuyển mã SDK Vanilla JS
│   ├── favicon.svg             # Biểu trưng khiên xác thực Tố Giác Số
│   └── og-cover.svg            # Ảnh OpenGraph chia sẻ mạng xã hội (1200×630)
├── docs/
│   ├── openapi.yaml            # Đặc tả chuẩn OpenAPI 3.1.0 đầy đủ cho /api/v1/open/*
│   └── integration-guide.md    # Hướng dẫn tích hợp, xử lý UX cảnh báo ABC & tối ưu Cache
├── examples/
│   ├── check-account.mjs       # Ví dụ tích hợp Node.js 20+ (ESM, Zero Dependency)
│   ├── check_account.php       # Ví dụ đối soát lô bằng PHP 8+ (strict_types, cURL)
│   ├── check_account.go        # Ví dụ tích hợp Golang 1.21+ (context timeout, stdlib)
│   └── check_account.py        # Ví dụ tích hợp Python 3 (urllib stdlib)
├── SECURITY.md                 # Chính sách bảo vệ dữ liệu NĐ 13/2023 & Công bố lỗ hổng
└── LICENSE                     # Giấy phép MIT cho bộ SDK, tài liệu & mã giao diện mẫu
```

---

## Minh bạch Pháp lý & Tuyên bố Miễn trừ

- **Không thay thế cơ quan tố tụng:** Tố Giác Số và Chương Minh Studio không phải cơ quan điều tra hay tòa án. Thông tin hiển thị là dữ liệu cảnh báo cộng đồng phục vụ mục đích phòng ngừa rủi ro dân sự trước giao dịch.
- **Cam kết 0đ phí xử lý:** Mọi hoạt động gửi cảnh báo, đăng ký hồ sơ thành viên uy tín và yêu cầu đính chính/gỡ thông tin nhầm lẫn tại [https://togiac.com/khieu-nai](https://togiac.com/khieu-nai) đều **hoàn toàn miễn phí**.

---

<div align="center">
  Phát triển & vận hành bởi <strong>Chương Minh Studio</strong> · <a href="https://togiac.com">https://togiac.com</a>
</div>
