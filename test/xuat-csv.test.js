import test from 'node:test';
import assert from 'node:assert/strict';
import { xuatCsv } from '../src/xuat-csv.js';

const motO = (giaTri) => xuatCsv(['a'], [{ a: giaTri }]).slice('a\r\n'.length);

test('dòng đầu là tên cột, cách nhau bằng CRLF, không xuống dòng ở cuối', () => {
  assert.equal(
    xuatCsv(['ma', 'tong'], [{ ma: 'A1', tong: 100 }, { ma: 'A2', tong: 200 }]),
    'ma,tong\r\nA1,100\r\nA2,200',
  );
});

test('không có dòng dữ liệu thì chỉ in tên cột', () => {
  assert.equal(xuatCsv(['ma', 'tong'], []), 'ma,tong');
});

test('ô theo thứ tự của cot, bỏ qua khoá không có trong cot', () => {
  assert.equal(xuatCsv(['b', 'a'], [{ a: 1, thua: 9, b: 2 }]), 'b,a\r\n2,1');
});

test('bọc nháy kép khi có dấu phẩy, nháy kép, \\n hoặc \\r', () => {
  assert.equal(motO('a,b'), '"a,b"');
  assert.equal(motO('nói "chào"'), '"nói ""chào"""');
  assert.equal(motO('a\nb'), '"a\nb"');
  assert.equal(motO('a\rb'), '"a\rb"');
  assert.equal(motO('bình thường'), 'bình thường');
});

test('null, undefined và khoá thiếu thành ô rỗng', () => {
  assert.equal(xuatCsv(['a', 'b', 'c'], [{ a: null, b: undefined }]), 'a,b,c\r\n,,');
});

test('số 0 và false vẫn in ra', () => {
  assert.equal(xuatCsv(['a', 'b'], [{ a: 0, b: false }]), 'a,b\r\n0,false');
});

test('chuỗi bắt đầu bằng = + - @ được thêm nháy đơn', () => {
  assert.equal(motO('=1+1'), "'=1+1");
  assert.equal(motO('+84'), "'+84");
  assert.equal(motO('-5'), "'-5");
  assert.equal(motO('@x'), "'@x");
  assert.equal(motO('a=1'), 'a=1');
});

test('số âm kiểu number giữ nguyên', () => {
  assert.equal(motO(-5), '-5');
});

test('vừa là công thức vừa có ký tự đặc biệt', () => {
  assert.equal(motO('=SUM(A1,"x")'), `"'=SUM(A1,""x"")"`);
});

test('tên cột cũng theo luật của ô, vẫn đọc dữ liệu bằng tên gốc', () => {
  assert.equal(xuatCsv(['a,b', '=c'], [{ 'a,b': 1, '=c': 2 }]), `"a,b",'=c\r\n1,2`);
});
