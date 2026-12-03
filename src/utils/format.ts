export function isoOffset(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().slice(0, 10);
}

export function formatTHB(num: number): string {
  return (
    '฿' +
    Number(num || 0).toLocaleString('th-TH', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function formatTHBShort(num: number): string {
  return (
    '฿' +
    Number(num || 0).toLocaleString('th-TH', {
      maximumFractionDigits: 0,
    })
  );
}

export function formatThaiDate(iso: string): string {
  if (!iso) return '-';
  const months = [
    'ม.ค.',
    'ก.พ.',
    'มี.ค.',
    'เม.ย.',
    'พ.ค.',
    'มิ.ย.',
    'ก.ค.',
    'ส.ค.',
    'ก.ย.',
    'ต.ค.',
    'พ.ย.',
    'ธ.ค.',
  ];
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const y = parseInt(parts[0], 10) + 543;
  const m = months[parseInt(parts[1], 10) - 1] || '';
  const d = parseInt(parts[2], 10);
  return `${d} ${m} ${y}`;
}

export function getDiscountRate(totalKg: number): number {
  if (totalKg >= 200) return 0.07;
  if (totalKg >= 100) return 0.05;
  return 0;
}
