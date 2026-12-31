const LOAI_HOP_LE = ['phan_tram', 'so_tien'];

export function apDungMa(tong, ma, luc) {
  if (!Number.isInteger(tong) || tong < 0) {
    throw new TypeError('tong phải là số nguyên từ 0 trở lên');
  }
  if (ma === null) return { giam: 0, conLai: tong };
  if (!LOAI_HOP_LE.includes(ma.loai)) {
    throw new TypeError(`loai không hợp lệ: ${ma.loai}`);
  }

  const { loai, giaTri, toiThieu, toiDa, hetHan } = ma;
  const duToiThieu = toiThieu == null || tong >= toiThieu;
  // Đúng thời điểm hetHan vẫn dùng được. hetHan không đọc được thì coi như không dùng được.
  const conHan = hetHan == null || luc.getTime() <= Date.parse(hetHan);
  if (!duToiThieu || !conHan) return { giam: 0, conLai: tong };

  const giamGoc = loai === 'phan_tram' ? tinhPhanTram(tong, giaTri) : giaTri;
  const giam = Math.min(giamGoc, toiDa ?? Infinity, tong);
  return { giam, conLai: tong - giam };
}

function tinhPhanTram(tong, giaTri) {
  // toPrecision khử sai số dấu phẩy động, để 1.1% hay 0.57% không bị làm tròn xuống thiếu 1 đồng.
  return Math.floor(Number(((tong * giaTri) / 100).toPrecision(15)));
}
