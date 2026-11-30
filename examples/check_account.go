// Tố Giác Số (togiac.com) — Go 1.21+ Open API Client Example
// Một sản phẩm của Chương Minh Studio
//
// Chạy thử:
//   TOGIAC_API_KEY="tg_live_..." go run examples/check_account.go 190368889999
package main

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"
)

type QuickCheckResponse struct {
	EntityType       string `json:"entity_type"`
	IdentifierMasked string `json:"identifier_masked"`
	Flagged          bool   `json:"flagged"`
	RiskLevel        string `json:"risk_level"`
	ApprovedReports  int    `json:"approved_reports"`
	LatestCode       string `json:"latest_code"`
	TotalAmountVND   int64  `json:"total_amount_vnd"`
}

func main() {
	apiBase := strings.TrimRight(os.Getenv("TOGIAC_API_BASE"), "/")
	if apiBase == "" {
		apiBase = "https://api.l.lc/togiac"
	}
	apiKey := strings.TrimSpace(os.Getenv("TOGIAC_API_KEY"))
	if apiKey == "" {
		fmt.Fprintln(os.Stderr, "Thiếu biến môi trường TOGIAC_API_KEY (tạo miễn phí tại https://togiac.com/developers)")
		os.Exit(1)
	}

	target := "190368889999"
	if len(os.Args) > 1 && strings.TrimSpace(os.Args[1]) != "" {
		target = strings.TrimSpace(os.Args[1])
	}

	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	endpoint := fmt.Sprintf("%s/api/v1/open/check?value=%s", apiBase, url.QueryEscape(target))
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, endpoint, nil)
	if err != nil {
		fmt.Fprintln(os.Stderr, "Lỗi tạo request:", err)
		os.Exit(1)
	}
	req.Header.Set("X-API-Key", apiKey)
	req.Header.Set("Accept", "application/json")

	client := &http.Client{Timeout: 3 * time.Second}
	resp, err := client.Do(req)
	if err != nil {
		fmt.Fprintln(os.Stderr, "Lỗi kết nối API:", err)
		os.Exit(1)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(io.LimitReader(resp.Body, 65536))
	if err != nil {
		fmt.Fprintln(os.Stderr, "Lỗi đọc phản hồi:", err)
		os.Exit(1)
	}
	if resp.StatusCode != http.StatusOK {
		fmt.Fprintf(os.Stderr, "HTTP %d: %s\n", resp.StatusCode, string(body))
		os.Exit(1)
	}

	var parsed QuickCheckResponse
	if err := json.Unmarshal(body, &parsed); err != nil {
		fmt.Fprintln(os.Stderr, "Lỗi giải mã JSON:", err)
		os.Exit(1)
	}

	out, _ := json.MarshalIndent(parsed, "", "  ")
	fmt.Println(string(out))
}
