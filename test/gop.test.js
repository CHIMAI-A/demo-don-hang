// Test do người gộp thêm, sau khi so hai bản viết độc lập (xem M03/quyet-dinh.md).
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { apDungMa } from '../src/ma-giam-gia.js';
const luc = new Date('2026-12-31T00:00:00Z');

test('phần trăm lẻ khớp phép tính bằng số nguyên', () => {
  for (let phanNghin = 1; phanNghin <= 1000; phanNghin++) {
    for (const tong of [99, 1000, 100000, 1234567]) {
      const dung = Number((BigInt(tong) * BigInt(phanNghin)) / 1000n);
      assert.equal(apDungMa(tong, { loai: 'phan_tram', giaTri: phanNghin / 10 }, luc).giam, dung, `${tong} x ${phanNghin / 10}%`);
    }
  }
});

test('null ở toiThieu, toiDa, hetHan nghĩa là không giới hạn', () => {
  assert.equal(apDungMa(1000, { loai: 'so_tien', giaTri: 50, toiThieu: null, toiDa: null, hetHan: null }, luc).giam, 50);
});
