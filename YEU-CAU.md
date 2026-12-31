# Yêu cầu

Dự án mẫu, dữ liệu tự tạo. Không dùng thư viện ngoài. Tiền là số nguyên đồng.

## 1. Mã giảm giá, `src/ma-giam-gia.js`
`export function apDungMa(tong, ma, luc)` trả về `{ giam, conLai }`.
- `ma` là `null` hoặc `{ loai: 'phan_tram' | 'so_tien', giaTri, toiThieu, toiDa, hetHan }`. `toiThieu`, `toiDa`, `hetHan` có thể không có.
- `ma` là `null` thì không giảm. `tong` nhỏ hơn `toiThieu` thì không giảm. Bằng `toiThieu` thì được giảm.
- `hetHan` là chuỗi ISO. Mã còn dùng được đến đúng thời điểm `hetHan`, sau đó thì không giảm. `luc` là `Date`.
- Phần trăm làm tròn xuống. `toiDa` là số tiền giảm nhiều nhất, dùng cho cả hai loại. Tiền giảm không vượt quá `tong`.
- `tong` không phải số nguyên từ 0 trở lên, hoặc `loai` lạ, thì ném `TypeError`.

## 2. Phí giao hàng, `src/phi-giao.js`
`export function phiGiao({ gram, vung, tong })` trả về số tiền.
- Vùng `noi_thanh`: 20000 cho 2000 gram đầu. Vùng `ngoai_thanh`: 35000 cho 2000 gram đầu.
- Mỗi 500 gram tiếp theo thêm 5000, phần lẻ tính tròn lên. 2001 gram là thêm một nấc.
- `tong` từ 500000 trở lên thì miễn phí cho `noi_thanh`, giảm 50% cho `ngoai_thanh` (làm tròn xuống).
- `gram` phải là số lớn hơn 0, `vung` phải là một trong hai giá trị trên, sai thì ném `TypeError`.

## 3. Xuất CSV, `src/xuat-csv.js`
`export function xuatCsv(cot, dong)` trả về chuỗi. `cot` là mảng tên cột, `dong` là mảng object.
- Dòng đầu là tên cột. Các dòng cách nhau bằng `\r\n`, không có xuống dòng ở cuối.
- Ô có dấu phẩy, dấu nháy kép, `\n` hoặc `\r` thì bọc trong nháy kép, nháy kép bên trong viết hai lần.
- `null` và `undefined` thành ô rỗng. Số 0 và `false` vẫn in ra.
- Chuỗi bắt đầu bằng `=`, `+`, `-`, `@` thì thêm `'` ở đầu để bảng tính không chạy như công thức. Số âm kiểu number thì giữ nguyên.

Mỗi phần có file test riêng trong `test/`, cùng tên với file trong `src/`.
