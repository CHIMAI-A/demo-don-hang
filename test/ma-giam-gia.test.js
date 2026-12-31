import test from 'node:test';
import assert from 'node:assert/strict';
import { apDungMa } from '../src/ma-giam-gia.js';

const LUC = new Date('2026-06-15T12:00:00.000Z');
const phanTram = (giaTri, them = {}) => ({ loai: 'phan_tram', giaTri, ...them });
const soTien = (giaTri, them = {}) => ({ loai: 'so_tien', giaTri, ...them });
const kiem = (tong, ma, giam, luc = LUC) =>
  assert.deepEqual(apDungMa(tong, ma, luc), { giam, conLai: tong - giam });

test('ma là null thì không giảm', () => {
  kiem(100000, null, 0);
});

test('giảm theo phần trăm và theo số tiền', () => {
  kiem(200000, phanTram(10), 20000);
  kiem(200000, soTien(30000), 30000);
});

test('phần trăm làm tròn xuống', () => {
  kiem(999, phanTram(10), 99);
  kiem(9, phanTram(10), 0);
});

test('phần trăm lẻ không bị lệch do số dấu phẩy động', () => {
  // Kiểm mọi mức 0.01% đến 100%, so với phép tính bằng số nguyên.
  for (const tong of [100, 1000, 10000, 123456, 1000000]) {
    for (let phanVan = 1; phanVan <= 10000; phanVan++) {
      const mongDoi = Number((BigInt(tong) * BigInt(phanVan)) / 10000n);
      assert.equal(apDungMa(tong, phanTram(phanVan / 100), LUC).giam, mongDoi, `${tong} x ${phanVan / 100}%`);
    }
  }
});

test('toiThieu: nhỏ hơn thì không giảm, bằng thì được giảm', () => {
  kiem(99999, soTien(10000, { toiThieu: 100000 }), 0);
  kiem(100000, soTien(10000, { toiThieu: 100000 }), 10000);
});

test('hetHan: đúng thời điểm còn dùng được, sau 1 ms thì không', () => {
  const ma = soTien(10000, { hetHan: '2026-06-15T12:00:00.000Z' });
  kiem(100000, ma, 10000, new Date('2026-06-15T11:59:59.999Z'));
  kiem(100000, ma, 10000, new Date('2026-06-15T12:00:00.000Z'));
  kiem(100000, ma, 0, new Date('2026-06-15T12:00:00.001Z'));
});

test('hetHan có múi giờ được so theo cùng một thời điểm', () => {
  const ma = soTien(10000, { hetHan: '2026-06-15T19:00:00+07:00' });
  kiem(100000, ma, 10000, LUC);
  kiem(100000, ma, 0, new Date(LUC.getTime() + 1));
});

test('toiDa chặn cả hai loại', () => {
  kiem(1000000, phanTram(50, { toiDa: 100000 }), 100000);
  kiem(1000000, soTien(300000, { toiDa: 100000 }), 100000);
  kiem(1000000, phanTram(5, { toiDa: 100000 }), 50000);
  kiem(1000000, soTien(300000, { toiDa: 0 }), 0);
});

test('tiền giảm không vượt quá tong', () => {
  kiem(20000, soTien(50000), 20000);
  kiem(20000, soTien(50000, { toiDa: 40000 }), 20000);
  kiem(20000, phanTram(150), 20000);
  kiem(0, soTien(50000), 0);
});

test('tong không hợp lệ thì ném TypeError, kể cả khi ma là null', () => {
  for (const tong of [-1, 1.5, NaN, Infinity, '1000', null, undefined]) {
    assert.throws(() => apDungMa(tong, null, LUC), TypeError);
    assert.throws(() => apDungMa(tong, soTien(1000), LUC), TypeError);
  }
});

test('loai lạ thì ném TypeError, kể cả khi mã hết hạn hoặc chưa đủ toiThieu', () => {
  assert.throws(() => apDungMa(1000, { loai: 'tang_qua', giaTri: 10 }, LUC), TypeError);
  assert.throws(() => apDungMa(1000, { giaTri: 10 }, LUC), TypeError);
  assert.throws(
    () => apDungMa(1000, { loai: 'tang_qua', giaTri: 10, toiThieu: 5000, hetHan: '2020-01-01T00:00:00Z' }, LUC),
    TypeError,
  );
});

test('không sửa object ma truyền vào', () => {
  const ma = Object.freeze(phanTram(10, { toiDa: 5000 }));
  kiem(100000, ma, 5000);
});
