import {after, before, describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {STATUS_FILTER_OPTIONS, filterBookingsByStatus} from '../src/bookingFilter.js';
import {startServer} from './server-helper.js';

describe('Status filter and non-destructive cancellation regression', () => {
  it('provides exactly 3 status filter options: Tất cả, Đã đặt, Đã hủy', () => {
    assert.deepEqual(STATUS_FILTER_OPTIONS, [
      {value: 'all', label: 'Tất cả'},
      {value: 'booked', label: 'Đã đặt'},
      {value: 'cancelled', label: 'Đã hủy'},
    ]);
  });

  it('filters bookings by status, handles empty results, and reflects status updates immediately', () => {
    const initial = [
      {id: 1, status: 'booked', title: 'A'},
      {id: 2, status: 'booked', title: 'B'},
    ];

    assert.equal(filterBookingsByStatus(initial, 'all').length, 2);
    assert.equal(filterBookingsByStatus(initial, 'booked').length, 2);
    assert.equal(filterBookingsByStatus(initial, 'cancelled').length, 0);

    const afterCancel = initial.map((b) => (b.id === 1 ? {...b, status: 'cancelled'} : b));
    assert.deepEqual(filterBookingsByStatus(afterCancel, 'booked').map((b) => b.id), [2]);
    assert.deepEqual(filterBookingsByStatus(afterCancel, 'cancelled').map((b) => b.id), [1]);
    assert.equal(filterBookingsByStatus(afterCancel, 'all').length, 2);
  });

  it('MyBookingsView includes bookings in useMemo deps, checks visibleBookings.length, and has no delete UI', () => {
    const viewPath = fileURLToPath(new URL('../src/MyBookingsView.jsx', import.meta.url));
    const source = readFileSync(viewPath, 'utf8');
    assert.match(source, /\[bookings,\s*statusFilter\]/);
    assert.match(source, /visibleBookings\.length === 0/);
    assert.doesNotMatch(source, /handleDelete/);
    assert.doesNotMatch(source, /method:\s*'DELETE'/);
  });

  describe('API non-deletion and reload persistence', () => {
    let server;

    before(async () => {
      server = await startServer();
    });

    after(async () => {
      await server.stop();
    });

    it('returns 404 for DELETE /api/bookings/:id and preserves cancelled bookings on reload', async () => {
      const delRes = await server.api('/api/bookings/1', {method: 'DELETE'});
      assert.equal(delRes.status, 404);

      const cancelRes = await server.api('/api/bookings/1/cancel', {
        method: 'PATCH',
        body: JSON.stringify({scope: 'single'}),
      });
      assert.equal(cancelRes.status, 200);
      assert.equal(cancelRes.body.status, 'cancelled');

      const reloaded = await server.api('/api/bookings?owner=Nam');
      assert.equal(reloaded.status, 200);
      const booking1 = reloaded.body.find((b) => b.id === 1);
      assert.ok(booking1);
      assert.equal(booking1.status, 'cancelled');
    });
  });
});
