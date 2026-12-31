const GRAM_DAU = 2000;
const GRAM_MOI_NAC = 500;
const PHI_MOI_NAC = 5000;
const TONG_UU_DAI = 500000;

// Dùng Map để chỉ nhận đúng chuỗi tên vùng, không nhận tên có sẵn của Object.
const PHI_DAU = new Map([
  ['noi_thanh', 20000],
  ['ngoai_thanh', 35000],
]);

export function phiGiao({ gram, vung, tong }) {
  if (!Number.isFinite(gram) || gram <= 0) {
    throw new TypeError('gram phải là số lớn hơn 0');
  }
  if (!PHI_DAU.has(vung)) {
    throw new TypeError('vung phải là noi_thanh hoặc ngoai_thanh');
  }

  const soNac = Math.ceil(Math.max(0, gram - GRAM_DAU) / GRAM_MOI_NAC);
  const phi = PHI_DAU.get(vung) + soNac * PHI_MOI_NAC;

  if (tong >= TONG_UU_DAI) {
    return vung === 'noi_thanh' ? 0 : Math.floor(phi / 2);
  }
  return phi;
}
