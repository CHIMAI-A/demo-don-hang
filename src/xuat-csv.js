function taoO(giaTri) {
  if (giaTri === null || giaTri === undefined) return '';
  let o = String(giaTri);
  // Chỉ chặn công thức với kiểu chuỗi, để số âm kiểu number giữ nguyên.
  if (typeof giaTri === 'string' && /^[=+\-@]/.test(o)) o = `'${o}`;
  return /[",\n\r]/.test(o) ? `"${o.replaceAll('"', '""')}"` : o;
}

export function xuatCsv(cot, dong) {
  const cacDong = [cot, ...dong.map((d) => cot.map((ten) => d[ten]))];
  return cacDong.map((cacO) => cacO.map(taoO).join(',')).join('\r\n');
}
