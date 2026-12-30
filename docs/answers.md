# S13 Bài 07 – Soạn checklist review và soi một tính năng vừa thêm

1. **Mục tiêu bài tập:** Xây dựng checklist review 5 nhóm (tối đa 10 câu) bám sát dự án `ex07/app`, review độc lập `docs/change.diff` và `docs/agent-report.md`, gỡ bỏ phần làm thừa và sửa các lỗi logic của bộ lọc trạng thái ở màn `Lịch của tôi`.
2. **Checklist review (`docs/reviews/review-checklist.md`):** Gồm đúng 5 nhóm, mỗi nhóm 2 câu (tổng 10 câu): Đúng yêu cầu, Đường sai, Quyền và bảo mật, Test, Làm thừa.
3. **Kết quả so sánh `docs/agent-report.md` và `docs/change.diff`:**
   - Báo cáo của agent chỉ ghi đã thêm bộ lọc và `npm test` xanh.
   - Diff thực tế tự ý thêm `DELETE /api/bookings/:id` (xóa vĩnh viễn DB) và nút `Xóa` trên thẻ `Đã hủy` (không được báo cáo, vi phạm `AGENTS.md` mục 7 và `docs/change-request.md`).
4. **Phần làm thừa đã gỡ:**
   - Xóa route `DELETE /api/bookings/:id` trong `server/index.js`.
   - Xóa hàm `handleDelete` và nút `Xóa` trong `src/MyBookingsView.jsx`.
5. **Lỗi đã sửa:**
   - Bổ sung `bookings` vào dependency array của `useMemo` (`[bookings, statusFilter]`) và tách `src/bookingFilter.js` để đảm bảo danh sách cập nhật ngay sau khi hủy lịch.
   - Sửa empty state kiểm tra `visibleBookings.length === 0` thay vì `bookings.length === 0`, hiển thị `"Không có lịch đặt nào phù hợp."` khi lọc không có kết quả.
6. **Kết quả kiểm thử sau sửa:**
   - `npm test`: **31/31 PASS** (27 test gốc + 4 test hồi quy mới trong `tests/filter-and-no-delete.test.js`).
   - `npm run build`: **Thành công** (402ms).
   - Giới hạn môi trường: Chrome DevTools MCP không tìm thấy `DevToolsActivePort` và không có Playwright/Chromium cài sẵn, nên thao tác click trực tiếp trên trình duyệt được ghi rõ trong `docs/reviews/review-report.md`.
7. **Kết luận:** Đã gỡ toàn bộ phần làm thừa, sửa triệt để lỗi bộ lọc và empty state, bảo toàn nghiệp vụ hủy lịch chỉ đổi trạng thái (`booked` → `cancelled`), không xóa dòng dữ liệu.
