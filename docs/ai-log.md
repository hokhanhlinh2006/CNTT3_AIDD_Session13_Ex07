# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Thực hiện toàn bộ bài tập S13 Bài 07 trong `ex07/app`: tạo `review-checklist.md`, review độc lập `change.diff` vs `agent-report.md`, kiểm thử, sửa phần làm thừa và lỗi bộ lọc, bổ sung test, hoàn thiện `review-report.md`, `answers.md`, `ai-log.md`, `evidence/` và đẩy lên GitHub. | Agent đã đọc toàn bộ tài liệu và source code; tạo `docs/reviews/review-checklist.md` (5 nhóm, 10 câu); phát hiện 2 phần làm thừa/vi phạm nghiệp vụ (`DELETE /api/bookings/:id` và nút `Xóa`) và 2 lỗi logic (`useMemo` thiếu `bookings`, empty state sai); khởi động cả backend (5191) và frontend (5190); sửa `server/index.js`, `src/MyBookingsView.jsx`, tạo `src/bookingFilter.js` và `tests/filter-and-no-delete.test.js`; chạy `npm test` (31/31 PASS) và `npm run build` (thành công). | Kiểm tra trực tiếp `git diff --check`, `git diff --stat`, `npm test` (31/31 PASS), `npm run build`, đối chiếu kết quả kiểm tra `DELETE` trước sửa (`200`, mất bản ghi) và sau sửa (`404`, giữ bản ghi `cancelled`). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không thể tự động hóa bước click trình duyệt bằng Chrome DevTools MCP do máy chưa bật remote debugging (`DevToolsActivePort` không tồn tại) và không có Playwright/Chromium cài sẵn.
- Phát hiện bằng cách nào: Gọi browser subagent kết nối tới `http://localhost:5190/` và kiểm tra công cụ browser có sẵn trên máy.
- Đã xử lý và kiểm lại ra sao: Ghi nhận trung thực giới hạn môi trường trong `docs/reviews/review-report.md`, đồng thời kiểm chứng API trực tiếp trên server sống, chạy `npm test` (31/31 PASS với regression test cho `MyBookingsView.jsx`, `bookingFilter.js` và `DELETE`) và `npm run build` thành công.
