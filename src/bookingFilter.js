export const STATUS_FILTER_OPTIONS = [
  {value: 'all', label: 'Tất cả'},
  {value: 'booked', label: 'Đã đặt'},
  {value: 'cancelled', label: 'Đã hủy'},
];

export function filterBookingsByStatus(bookings, statusFilter) {
  return bookings.filter((booking) => statusFilter === 'all' || booking.status === statusFilter);
}
