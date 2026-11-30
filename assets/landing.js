(() => {
  "use strict";

  const SAMPLES = {
    "190368889999": {
      url: "togiac.com/ho-so/TG-DEMO-101A",
      latency: "0.18 ms · Redis L1",
      tone: "danger",
      badge: "Cảnh báo rủi ro cao — Đã duyệt chứng từ",
      title: "TCB 1903****9999",
      blueTick: true,
      score: "94/100",
      scoreLabel: "MỨC RỦI RO",
      kpis: [
        ["Chủ thể ghi nhận", "Trần Q*** K**"],
        ["Thiệt hại cộng gộp", "48.500.000 ₫"],
        ["Đồng thuận cộng đồng", "4.9 ★ · 24 đánh giá"]
      ],
      desc: "Đối tượng dẫn dụ nạn nhân vào nhóm Telegram điều phối đơn hàng ảo, hai đơn nhỏ đầu hoàn tiền đúng hẹn, đến đơn 48,5 triệu đồng thì báo sai cú pháp để chiếm đoạt.",
      verifiedBy: "Đối chiếu bởi Trung tâm An toàn Giao dịch VietQR",
      liveHref: "https://togiac.com/?q=TG-DEMO-101A"
    },
    "@lehoangphuc_sec": {
      url: "togiac.com/thanh-vien/lehoangphuc_sec",
      latency: "0.14 ms · Redis L1",
      tone: "safe",
      badge: "Tài khoản uy tín · Đã xác minh danh tính",
      title: "KS. Lê Hoàng Phúc",
      blueTick: true,
      score: "97/100",
      scoreLabel: "ĐỘ TIN CẬY",
      kpis: [
        ["Chuyên môn", "Kỹ sư an ninh mạng"],
        ["Hồ sơ đã đối chiếu", "133 hồ sơ"],
        ["Website chính thức", "phucsec.vn"]
      ],
      desc: "Chuyên gia phân tích tệp APK độc hại mạo danh dịch vụ công, kiểm tra tên miền phishing ngân hàng và hướng dẫn cộng đồng khóa phiên khẩn cấp khi lộ OTP.",
      verifiedBy: "Hồ sơ tích xanh xác thực · Hỗ trợ cộng đồng 0đ",
      liveHref: "https://togiac.com/thanh-vien/lehoangphuc_sec"
    },
    "dichvucong-capnhat-vneid.com": {
      url: "togiac.com/?q=dichvucong-capnhat-vneid.com",
      latency: "0.21 ms · Redis L1",
      tone: "danger",
      badge: "Tên miền giả mạo — Phát tán APK độc hại",
      title: "dichvucong-capnhat-vneid.com",
      blueTick: true,
      score: "98/100",
      scoreLabel: "MỨC RỦI RO",
      kpis: [
        ["Phân loại", "Website Phishing"],
        ["Phương thức", "Chiếm quyền Accessibility"],
        ["Nguồn đối chiếu", "Dự án Chống Lừa Đảo"]
      ],
      desc: "Trang web giả mạo cổng dịch vụ công yêu cầu tải tệp .APK ngoài kho ứng dụng chính thức để đọc trộm tin nhắn OTP và tự động chuyển tiền nền.",
      verifiedBy: "Đồng bộ danh sách chặn an ninh mạng",
      liveHref: "https://togiac.com/?q=dichvucong-capnhat-vneid.com"
    }
  };

  const CODE_SNIPPETS = {
    curl: `curl -sS "https://api.l.lc/togiac/api/v1/open/lookup?q=190368889999&page=1" \\
  -H "X-API-Key: tg_live_YOUR_API_KEY" \\
  -H "Accept: application/json"

# Kết quả phản hồi (< 1 ms từ Redis L1/L2):
# {
#   "match_mode": "exact_dossier",
#   "overall_risk": "scam",
#   "total_reports": 1,
#   "primary_dossier": {
#     "report_code": "TG-DEMO-101A",
#     "identifier_masked": "1903****9999",
#     "bank_code": "TCB",
#     "amount_vnd": 48500000
#   }
# }`,
    js: `const response = await fetch(
  "https://api.l.lc/togiac/api/v1/open/check?value=" + encodeURIComponent("190368889999"),
  {
    headers: {
      "X-API-Key": process.env.TOGIAC_API_KEY,
      "Accept": "application/json"
    }
  }
);

const result = await response.json();
if (result.flagged) {
  console.warn("Cảnh báo rủi ro:", result.risk_level, result.latest_code);
}`,
    php: `<?php
declare(strict_types=1);

$ch = curl_init("https://api.l.lc/togiac/api/v1/open/batch-check");
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 5,
    CURLOPT_HTTPHEADER     => [
        "Content-Type: application/json",
        "X-API-Key: " . getenv("TOGIAC_API_KEY"),
    ],
    CURLOPT_POSTFIELDS     => json_encode([
        "values" => ["190368889999", "0356123299", "dichvucong-capnhat-vneid.com"],
    ], JSON_UNESCAPED_UNICODE),
]);

$payload = json_decode((string) curl_exec($ch), true);`,
    go: `package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	req, _ := http.NewRequest("GET", "https://api.l.lc/togiac/api/v1/open/check?value=190368889999", nil)
	req.Header.Set("X-API-Key", os.Getenv("TOGIAC_API_KEY"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	fmt.Println(string(body))
}`,
    python: `import os
import urllib.request
import json

req = urllib.request.Request(
    "https://api.l.lc/togiac/api/v1/open/lookup?q=190368889999",
    headers={
        "X-API-Key": os.environ["TOGIAC_API_KEY"],
        "Accept": "application/json",
    },
)
with urllib.request.urlopen(req, timeout=5) as resp:
    data = json.loads(resp.read().decode("utf-8"))
    print(data["overall_risk"], data.get("total_reports", 0))`
  };

  // 1. Theme toggle
  const themeBtn = document.getElementById("btn-theme");
  themeBtn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("togiac_landing_theme", next);
    } catch (_) {}
  });

  // 2. Interactive Hero Preview
  const searchForm = document.getElementById("landing-search-form");
  const searchInput = document.getElementById("landing-search-input");
  const mockUrl = document.getElementById("mock-url");
  const mockLatency = document.getElementById("mock-latency");
  const mockCard = document.getElementById("mock-dossier");
  const mockTag = document.getElementById("mock-tag-text");
  const mockTagWrap = document.getElementById("mock-tag");
  const mockTitle = document.getElementById("mock-title-text");
  const mockScoreWrap = document.getElementById("mock-score");
  const mockScoreVal = document.getElementById("mock-score-val");
  const mockScoreLbl = document.getElementById("mock-score-lbl");
  const mockKpis = document.getElementById("mock-kpis");
  const mockDesc = document.getElementById("mock-desc");
  const mockVerified = document.getElementById("mock-verified");
  const mockLink = document.getElementById("mock-live-link");

  function renderMock(key) {
    const item = SAMPLES[key] || SAMPLES["190368889999"];
    const tone = item.tone === "safe" ? "safe" : "danger";
    if (mockUrl) mockUrl.textContent = item.url;
    if (mockLatency) mockLatency.textContent = item.latency;
    if (mockCard) mockCard.setAttribute("data-tone", tone);
    if (mockTagWrap) mockTagWrap.setAttribute("data-tone", tone);
    if (mockTag) mockTag.textContent = item.badge;
    if (mockTitle) mockTitle.textContent = item.title;
    if (mockScoreWrap) mockScoreWrap.setAttribute("data-tone", tone);
    if (mockScoreVal) mockScoreVal.textContent = item.score;
    if (mockScoreLbl) mockScoreLbl.textContent = item.scoreLabel;
    if (mockDesc) mockDesc.textContent = item.desc;
    if (mockVerified) mockVerified.textContent = item.verifiedBy;
    if (mockLink) mockLink.href = item.liveHref;
    if (mockKpis) {
      mockKpis.textContent = "";
      item.kpis.forEach(([k, v]) => {
        const div = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = k;
        const dd = document.createElement("dd");
        dd.textContent = v;
        div.appendChild(dt);
        div.appendChild(dd);
        mockKpis.appendChild(div);
      });
    }
  }

  document.querySelectorAll("[data-sample-q]").forEach((chip) => {
    chip.addEventListener("click", (e) => {
      e.preventDefault();
      const q = chip.getAttribute("data-sample-q") || "190368889999";
      if (searchInput) searchInput.value = q;
      const statusEl = document.getElementById("landing-search-status");
      if (statusEl) statusEl.textContent = "Đang hiển thị mẫu tra cứu " + q;
      document.querySelectorAll("[data-sample-q]").forEach((c) => c.classList.toggle("is-active", c === chip));
      renderMock(q);
    });
  });

  searchForm?.addEventListener("submit", (e) => {
    const q = (searchInput?.value || "").trim();
    if (!q) {
      e.preventDefault();
      window.location.href = "https://togiac.com/";
      return;
    }
    if (SAMPLES[q]) {
      renderMock(q);
    }
    // Cho phép form chuyển thẳng tới cổng chính https://togiac.com/?q=...
  });

  // 3. SDK Code Switcher
  const codeBlock = document.getElementById("sdk-code-output");
  const copyBtn = document.getElementById("btn-copy-sdk");
  let currentLang = "curl";

  document.querySelectorAll("[data-sdk-lang]").forEach((tab) => {
    tab.addEventListener("click", () => {
      currentLang = tab.getAttribute("data-sdk-lang") || "curl";
      document.querySelectorAll("[data-sdk-lang]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (codeBlock) codeBlock.textContent = CODE_SNIPPETS[currentLang] || CODE_SNIPPETS.curl;
    });
  });

  copyBtn?.addEventListener("click", () => {
    const code = CODE_SNIPPETS[currentLang] || CODE_SNIPPETS.curl;
    navigator.clipboard?.writeText(code).catch(() => {});
    const original = copyBtn.textContent;
    copyBtn.textContent = "Đã sao chép";
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 1600);
  });
})();
