import { test } from 'node:test';
import assert from 'node:assert/strict';
import { phiGiao } from '../src/phi-giao.js';

test('2000 gram đầu tính phí cơ bản theo vùng', () => {
  for (const gram of [0.5, 1, 1999, 2000]) {
    assert.equal(phiGiao({ gram, vung: 'noi_thanh', tong: 0 }), 20000);
    assert.equal(phiGiao({ gram, vung: 'ngoai_thanh', tong: 0 }), 35000);
  }
});

test('mỗi 500 gram tiếp theo thêm 5000, phần lẻ tròn lên', () => {
  const ca = [[2000.5, 1], [2001, 1], [2500, 1], [2501, 2], [3000, 2], [3001, 3]];
  for (const [gram, nac] of ca) {
    assert.equal(phiGiao({ gram, vung: 'noi_thanh', tong: 0 }), 20000 + nac * 5000);
    assert.equal(phiGiao({ gram, vung: 'ngoai_thanh', tong: 0 }), 35000 + nac * 5000);
  }
});

test('tong dưới 500000 thì không ưu đãi', () => {
  assert.equal(phiGiao({ gram: 1000, vung: 'noi_thanh', tong: 499999 }), 20000);
  assert.equal(phiGiao({ gram: 1000, vung: 'ngoai_thanh', tong: 499999 }), 35000);
});

test('tong từ 500000 thì miễn phí nội thành, kể cả hàng nặng', () => {
  assert.equal(phiGiao({ gram: 1000, vung: 'noi_thanh', tong: 500000 }), 0);
  assert.equal(phiGiao({ gram: 9000, vung: 'noi_thanh', tong: 500001 }), 0);
});

test('tong từ 500000 thì giảm 50% ngoại thành trên cả phí thêm', () => {
  assert.equal(phiGiao({ gram: 1000, vung: 'ngoai_thanh', tong: 500000 }), 17500);
  assert.equal(phiGiao({ gram: 2001, vung: 'ngoai_thanh', tong: 500000 }), 20000);
});

test('gram sai thì ném TypeError', () => {
  for (const gram of [0, -1, NaN, Infinity, '1000', null, undefined]) {
    assert.throws(() => phiGiao({ gram, vung: 'noi_thanh', tong: 0 }), TypeError);
  }
});

test('vung sai thì ném TypeError, kể cả khi đủ mức ưu đãi', () => {
  for (const vung of ['tinh_khac', 'NOI_THANH', '', 'toString', ['noi_thanh'], null, undefined]) {
    assert.throws(() => phiGiao({ gram: 1000, vung, tong: 500000 }), TypeError);
  }
});
