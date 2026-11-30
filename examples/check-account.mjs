/**
 * Tố Giác Số (togiac.com) — Node.js 20+ Open API Client Example
 * Một sản phẩm của Chương Minh Studio
 *
 * Chạy thử:
 *   TOGIAC_API_KEY="tg_live_..." node examples/check-account.mjs 190368889999
 */

const API_BASE = process.env.TOGIAC_API_BASE || "https://api.l.lc/togiac";
const API_KEY = process.env.TOGIAC_API_KEY || "";

if (!API_KEY) {
  console.error("Thiếu biến môi trường TOGIAC_API_KEY (tạo miễn phí tại https://togiac.com/developers)");
  process.exit(1);
}

/**
 * Kiểm tra nhanh 1 định danh (SĐT, STK ngân hàng, CCCD, tên miền)
 * @param {string} value
 */
export async function checkIdentifier(value) {
  const url = `${API_BASE}/api/v1/open/check?value=${encodeURIComponent(value.trim())}`;
  const res = await fetch(url, {
    method: "GET",
    headers: {
      "X-API-Key": API_KEY,
      "Accept": "application/json",
    },
    signal: AbortSignal.timeout(3000),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  }
  return res.json();
}

const sample = process.argv[2] || "190368889999";
checkIdentifier(sample)
  .then((data) => {
    console.log(JSON.stringify(data, null, 2));
    if (data.flagged) {
      console.warn(
        `[CẢNH BÁO] Định danh ${data.identifier_masked} có ${data.approved_reports} biên bản (${data.risk_level}) — Xem: https://togiac.com/ho-so/${data.latest_code}`
      );
    }
  })
  .catch((err) => {
    console.error("Lỗi gọi API Tố Giác Số:", err.message);
    process.exitCode = 1;
  });
