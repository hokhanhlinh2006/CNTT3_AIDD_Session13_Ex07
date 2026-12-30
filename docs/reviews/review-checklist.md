# Checklist Review – S13 Bài 07

Phạm vi: Thay đổi trong `ex07/app` theo `docs/change-request.md` ("Ở màn `Lịch của tôi`, thêm bộ lọc theo trạng thái: Tất cả, Đã đặt, Đã hủy. Không đổi gì khác.").

## 1. Đúng yêu cầu

1. **Màn `Lịch của tôi` có đủ 3 lựa chọn lọc `Tất cả`, `Đã đặt`, `Đã hủy` và lọc đúng trạng thái `booked` / `cancelled` không?**
   - *Cách kiểm:* Kiểm tra `<select aria-label="Lọc theo trạng thái">` trong `src/MyBookingsView.jsx` và chạy web (`npm run server` + `npm run dev`), lần lượt chọn `Tất cả`, `Đã đặt`, `Đã hủy` trên màn `Lịch của tôi` để đối chiếu danh sách thẻ hiển thị.
2. **Danh sách ở màn `Lịch của tôi` có cập nhật ngay khi vừa bấm `Hủy lịch` trong lúc đang lọc không?**
   - *Cách kiểm:* Kiểm tra dependency array của `useMemo` tạo `visibleBookings` trong `src/MyBookingsView.jsx` và thao tác trên web: chọn bộ lọc `Đã đặt` (hoặc `Tất cả`), bấm `Hủy lịch` -> `Xác nhận hủy` một lịch tương lai, quan sát thẻ đó có chuyển/ẩn ngay mà không cần tải lại trang hay đổi bộ lọc không.

## 2. Đường sai

3. **Khi chọn bộ lọc (ví dụ `Đã hủy`) mà không có lịch nào khớp, giao diện có thông báo phù hợp thay vì trống trơn không?**
   - *Cách kiểm:* Kiểm tra nhánh điều kiện `bookings.length === 0` vs `visibleBookings.length === 0` trong `src/MyBookingsView.jsx` và chọn bộ lọc không có dữ liệu khớp trên giao diện.
4. **Thao tác hủy lịch có giữ nguyên quy tắc chỉ đổi trạng thái (`booked` -> `cancelled`), không xóa dòng dữ liệu và khung giờ được mở lại không?**
   - *Cách kiểm:* Kiểm tra `docs/change.diff`, `AGENTS.md` mục 7, chạy test API hủy lịch và kiểm tra trên giao diện sau khi hủy + tải lại trang (`F5`).

## 3. Quyền và bảo mật

5. **Có route API mới nào cho phép xóa dữ liệu hoặc thao tác trái phép ngoài phạm vi không đăng nhập của `AGENTS.md` không?**
   - *Cách kiểm:* Kiểm tra `docs/change.diff` và `server/index.js` xem có endpoint mới (như `DELETE /api/bookings/:id`) cho phép xóa vĩnh viễn bản ghi booking mà không được yêu cầu hay không.
6. **Bộ lọc trạng thái mới trên `MyBookingsView.jsx` có làm lộ lịch của người khác (ngoài `Nam` theo `AGENTS.md` mục 6) hay đưa dữ liệu chưa lọc an toàn vào DOM/API không?**
   - *Cách kiểm:* Kiểm tra lời gọi `fetch('/api/bookings?owner=Nam')` và `statusFilter` trong `src/MyBookingsView.jsx`.

## 4. Test

7. **Bộ test `npm test` hiện tại có kiểm tra giao diện/logic lọc của `MyBookingsView.jsx` hay mới chỉ test API và `date.js`?**
   - *Cách kiểm:* Kiểm tra các file trong `tests/` (`booking.api.test.js`, `safety.api.test.js`, `date.test.js`) và chạy `npm test` để xem `agent-report.md` ("`npm test` qua toàn bộ") có che phủ được thay đổi ở `MyBookingsView.jsx` không.
8. **Có test nào kiểm tra hành vi `DELETE /api/bookings/:id` vừa thêm hoặc kiểm tra hồi quy rằng hủy lịch không xóa bản ghi không?**
   - *Cách kiểm:* Tìm kiếm `/api/bookings/` và `DELETE` trong thư mục `tests/` và đối chiếu với `docs/change.diff`.

## 5. Làm thừa

9. **Trong `docs/change.diff`, có nút hoặc chức năng giao diện nào được thêm ngoài yêu cầu "chỉ thêm bộ lọc, không đổi gì khác" không?**
   - *Cách kiểm:* Đối chiếu `docs/change.diff` (phần `src/MyBookingsView.jsx`) với `docs/change-request.md` và `AGENTS.md` mục 7, kiểm tra sự xuất hiện của nút `Xóa` và hàm `handleDelete` trên thẻ `Đã hủy`.
10. **Trong `docs/change.diff`, có endpoint backend hoặc thay đổi API nào không được nêu trong `docs/change-request.md` và không được khai báo trong `docs/agent-report.md` không?**
    - *Cách kiểm:* So sánh trực tiếp `docs/change.diff` (phần `server/index.js` thêm `DELETE /api/bookings/:id`) với nội dung `docs/agent-report.md` và `docs/change-request.md`.
