import { CustomerBill, Product, ProductMenuItem, QuoteItem, Transaction } from '../types';
import { isoOffset } from '../utils/format';

export const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDUqZuLqrsPmwOsXJ4W1jj8PoIKb8JV5wXm7s-kb29YtLhERgs0D0Rst1bU5GGrKV5DnuNtgVfdIq36X9Dh8OahQV0rUG6Hhoez9X1P-ViV_zNAyKvAYOEv90bsvU2uZdlAYbKtdJsKn01TB5N_T8wruzQpUCg9C3NHMsKOEA4R05tumvWgtgGWhffC9gzIUJ4aixm_-jMDE0N0l88B5XzWPLl9R8wxD1h8JiH1OejPy76k21JORy1Ow_qt';

export const PRODUCT_IMAGES = {
  breastAndFillet:
    'https://lh3.googleusercontent.com/aida/ALJJyrDdYFKlzehTF8yrjWYrvAUa7azzjYbjy5gWhehjVeCfBsJZqtq4iqtLKuTxGSvD3F3IsOW7AWf_HEyBmnVPtf1NYhscbJr98klD0-TcXB2YfUVpc3Ce5ay8MGv7NhhpUoXxJWX21GZIRDzHUkoaMa-Jl9SZI7NhWAZ-bo3R9TeyrEmjZ2VcBOhYTdOrrDfSQMlUQZook40lzUHNDyHBBzjxJqywiD7uyaibBQQI3TD2so6FxjHz8esWnrLT',
  wingsAndLegQuarter:
    'https://lh3.googleusercontent.com/aida/ALJJyrArWCt4UmhuWfVgzz7ZvQJlnzbjkAgw8XBlRndwvQtgpEe1X6ArbUxoWcG4kI_GkN6_mayZSyLC7jip-FpoxB8fPCHl5jD4lc7ituCoozRiiXcG--N7WI06zwdJjIRS899u8XNVet8a7unrWBHZ2BHYalqxnswUlyFBt6nu-p1klo0V8ufEZUw0XcbcYpwrS84r2yDvHaOulSt7KEp0nCZmgDUqITrR8srZNsI0W0DYW9fybjAkEvDwpKkf',
  grilledChicken:
    'https://lh3.googleusercontent.com/aida/ALJJyrCmAyRKOVrA--MYJE3AxySpb5dIBBfJ4cb7HvfohwecW60rMzKA7so23oEmJVCC1rPgwcEtIMQVp37S1RcttYNAsO1IIZ8hWSsZS94YUTm9pDX7B4WegdXQX8DgmIQkz3H3Jj8Qs2P4Plwuc6pAQSCNZtLmMmsQ-aWBNh9qUBmU5-PJx8_z-jHozz5nGM-pXlRJ07i58xHKV2Rqg9U_uZKNzDOHJnTNOHO5yr2Qc6kAXx_aXnQb2sFtlCy4',
  wholeFrozenChicken:
    'https://lh3.googleusercontent.com/aida/ALJJyrCCfD3mYaJ5LqgbOdlSpBzVIHhBrGCZVQFnnSMEfensRV3P9CsZnixOlSlOBRjEWBxowXYhMDaLhm9NzF9UcoQzgDpzqn_C1wcxxtF7wSJnPPawlfkkLfKv_tq0q5eB98z30KEk1o9vMqmZSQT0P7DT8JTpAmHN-f2LaQ_no0NqpCn2oWjeCx-tMzpvTT6TBltzCpUAOkJIoCOe6vyThmZWj7wDkPJfG4SNNeCF7JrgHm6c3M0YwIG4st9-',
  offalAndCarcass:
    'https://lh3.googleusercontent.com/aida/ALJJyrAUD9Sh3UnJOUi5czQST_DFJ4yvBIRtXcFV0kiLgcGIg37RY8SECaWOOhEyx_FStg77lvlX2Sx8bo2SQxitynJIfeWTlxOP52ITJjN5DN3mvdsqWYbXHcNk1wiJ8FhLgXDjPZZgjBOX9XvgUg13cgiKX6kD-xF03NqFTcBqtX7Q6JPEKbcdMgD9IrDzGT7FWhQqxH8qSR9z6cO7lv86-RTy787Jo5PC8szPHX83gS_eFV1owp-iSFDevVxP',
};

export const CATEGORIES = {
  income: [
    'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
    'ขายปีกไก่ (ปีกเต็ม/ปีกกลาง/ปีกบน)',
    'ขายไก่ย่างเขาสวนกวาง',
    'ขายไก่ขุนไหว้เจ้าแช่แข็ง',
    'ขายโครงไก่/ขาซี/เครื่องใน',
    'รายรับอื่นๆ',
  ],
  expense: [
    'ซื้อวัตถุดิบไก่สด/ไก่ชำแหละ',
    'ค่าบรรจุภัณฑ์/ถุง 5 กก.',
    'ค่าขนส่งรถห้องเย็น',
    'ค่าแรงพนักงาน/ค่าล่วงเวลา',
    'ค่าน้ำ/ค่าไฟ/ห้องเย็น',
    'ค่าการตลาด/โปรโมชั่น',
    'รายจ่ายอื่นๆ',
  ],
};

export const PRODUCT_MENU_ITEMS: ProductMenuItem[] = [
  {
    id: 'all',
    categoryKey: 'all',
    label: 'ทั้งหมด',
    mobileLabel: 'ทั้งหมด',
    priceRange: 'ทุกหมวดสินค้า',
    mobilePriceRange: 'ทุกสินค้า',
    subtitle: 'ทุกหมวดสินค้า',
    img: LOGO_URL,
    alt: 'ทั้งหมด',
  },
  {
    id: 'fresh-parts',
    categoryKey: 'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
    label: 'อก / สันใน / สะโพก',
    mobileLabel: 'อก / สะโพก',
    priceRange: '฿74–93/กก.',
    mobilePriceRange: '฿74–93/กก.',
    subtitle: 'อก สันใน สะโพก',
    img: PRODUCT_IMAGES.breastAndFillet,
    alt: 'สะโพก อก สันใน',
  },
  {
    id: 'wings',
    categoryKey: 'ขายปีกไก่ (ปีกเต็ม/ปีกกลาง/ปีกบน)',
    label: 'ปีกไก่ / น่องติดสะโพก',
    mobileLabel: 'ปีกไก่',
    priceRange: '฿79–123/กก.',
    mobilePriceRange: '฿79–123/กก.',
    subtitle: 'น่องติดสะโพก และปีกไก่',
    img: PRODUCT_IMAGES.wingsAndLegQuarter,
    alt: 'น่องติดสะโพก และปีกไก่',
  },
  {
    id: 'grilled',
    categoryKey: 'ขายไก่ย่างเขาสวนกวาง',
    label: 'ไก่ย่างเขาสวนกวาง',
    mobileLabel: 'ไก่ย่าง',
    priceRange: '฿80–120/ตัว',
    mobilePriceRange: '฿80–120/ตัว',
    subtitle: 'ไก่ย่างเขาสวนกวาง',
    img: PRODUCT_IMAGES.grilledChicken,
    alt: 'ไก่ย่างเขาสวนกวาง',
  },
  {
    id: 'frozen-whole',
    categoryKey: 'ขายไก่ขุนไหว้เจ้าแช่แข็ง',
    label: 'ไก่ขุนไหว้เจ้า',
    mobileLabel: 'ไก่ขุนไหว้เจ้า',
    priceRange: '฿85/กก.',
    mobilePriceRange: '฿85/กก.',
    subtitle: 'ไก่ขุนไหว้เจ้าแช่แข็ง',
    img: PRODUCT_IMAGES.wholeFrozenChicken,
    alt: 'ไก่ขุนไหว้เจ้าแช่แข็ง',
  },
  {
    id: 'offal',
    categoryKey: 'ขายโครงไก่/ขาซี/เครื่องใน',
    label: 'เครื่องใน / ขาซี / โครง',
    mobileLabel: 'เครื่องใน/โครง',
    priceRange: '฿20–65/กก.',
    mobilePriceRange: '฿20–65/กก.',
    subtitle: 'เครื่องในผ่า ขาซี โครงไก่',
    img: PRODUCT_IMAGES.offalAndCarcass,
    alt: 'เครื่องในผ่า ขาซี โครงไก่',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'T-เนื้ออกเดี่ยว 5KG/ถุง',
    pack: '5 KG Unsize',
    price: 74,
    unit: 'กก.',
    img: PRODUCT_IMAGES.breastAndFillet,
    cat: 'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
  },
  {
    id: 'p2',
    name: 'T-เนื้ออกเดี่ยวลอกหนัง 5KG/ถุง',
    pack: '5 KG Unsize',
    price: 84,
    unit: 'กก.',
    img: PRODUCT_IMAGES.breastAndFillet,
    cat: 'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
  },
  {
    id: 'p3',
    name: 'T-สันใน 5KG/ถุง',
    pack: '5 KG Unsize',
    price: 89,
    unit: 'กก.',
    img: PRODUCT_IMAGES.breastAndFillet,
    cat: 'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
  },
  {
    id: 'p4',
    name: 'T-ปีกกลาง 5KG/ถุง',
    pack: '5 KG Unsize',
    price: 123,
    unit: 'กก.',
    img: PRODUCT_IMAGES.wingsAndLegQuarter,
    cat: 'ขายปีกไก่ (ปีกเต็ม/ปีกกลาง/ปีกบน)',
  },
  {
    id: 'p5',
    name: 'T-ปีกเต็ม 5KG/ถุง',
    pack: '5 KG Unsize',
    price: 90,
    unit: 'กก.',
    img: PRODUCT_IMAGES.wingsAndLegQuarter,
    cat: 'ขายปีกไก่ (ปีกเต็ม/ปีกกลาง/ปีกบน)',
  },
  {
    id: 'p6',
    name: 'T-น่องติดสะโพก 5KG/ถุง (M)',
    pack: '5 KG Unsize',
    price: 87,
    unit: 'กก.',
    img: PRODUCT_IMAGES.wingsAndLegQuarter,
    cat: 'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
  },
  {
    id: 'p7',
    name: 'T-สะโพก 5KG/ถุง',
    pack: '5 KG Unsize',
    price: 93,
    unit: 'กก.',
    img: PRODUCT_IMAGES.breastAndFillet,
    cat: 'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
  },
  {
    id: 'p8',
    name: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้)',
    pack: '5 ตัว/แพ็ค',
    price: 110,
    unit: 'ตัว',
    img: PRODUCT_IMAGES.grilledChicken,
    cat: 'ขายไก่ย่างเขาสวนกวาง',
  },
  {
    id: 'p9',
    name: 'ไก่ขุนไหว้เจ้าแช่แข็ง',
    pack: 'โปรโมชั่นพิเศษ',
    price: 85,
    unit: 'กก.',
    img: PRODUCT_IMAGES.wholeFrozenChicken,
    cat: 'ขายไก่ขุนไหว้เจ้าแช่แข็ง',
  },
  {
    id: 'p10',
    name: 'T-เครื่องในผ่า (คัดใหญ่) 5KG',
    pack: '5 KG Unsize',
    price: 56,
    unit: 'กก.',
    img: PRODUCT_IMAGES.offalAndCarcass,
    cat: 'ขายโครงไก่/ขาซี/เครื่องใน',
  },
];

export const INITIAL_QUOTE_ITEMS: QuoteItem[] = [
  { id: 'q1', name: 'T-C4/5/6', pack: '10 KG Unsize', price: 63, checked: false, qty: 100 },
  { id: 'q2', name: 'T-เนื้ออกเดี่ยว 5KG/ถุง', pack: '5 KG Unsize', price: 74, checked: true, qty: 200 },
  { id: 'q3', name: 'T-เนื้ออกเดี่ยวลอกหนัง 5KG/ถุง', pack: '5 KG Unsize', price: 84, checked: true, qty: 200 },
  { id: 'q4', name: 'T-สันใน 5KG/ถุง', pack: '5 KG Unsize', price: 89, checked: false, qty: 100 },
  { id: 'q5', name: 'T-ปีกบน 5KG/ถุง', pack: '5 KG Unsize', price: 79, checked: false, qty: 100 },
  { id: 'q6', name: 'T-ปีกกลาง 5KG/ถุง', pack: '5 KG Unsize', price: 123, checked: true, qty: 150 },
  { id: 'q7', name: 'T-ปีกเต็ม 5KG/ถุง', pack: '5 KG Unsize', price: 90, checked: false, qty: 100 },
  { id: 'q8', name: 'T-น่อง 5KG/ถุง', pack: '5 KG Unsize', price: 82, checked: false, qty: 100 },
  { id: 'q9', name: 'T-สะโพก 5KG/ถุง', pack: '5 KG Unsize', price: 93, checked: false, qty: 100 },
  { id: 'q10', name: 'T-น่องติดสะโพก 5KG/ถุง (M)', pack: '5 KG Unsize', price: 87, checked: true, qty: 300 },
  { id: 'q11', name: 'T-ขาซี (ตัดเล็บ) 5KG/ถุง', pack: '5 KG Unsize', price: 58, checked: false, qty: 100 },
  { id: 'q12', name: 'T-โครง 5KG/ถุง', pack: '5 KG Unsize', price: 20, checked: false, qty: 100 },
  { id: 'q13', name: 'T-เครื่องในผ่า (คัดใหญ่) 5KG', pack: '5 KG Unsize', price: 56, checked: false, qty: 100 },
  { id: 'q14', name: 'ไก่ย่างเขาสวนกวาง (หมักหนีบไม้)', pack: '5 ตัว ตามไซส์', price: 110, checked: false, qty: 50 },
];

export function getSeedTransactions(): Transaction[] {
  return [
    {
      id: 'tx-1',
      date: isoOffset(0),
      type: 'income',
      category: 'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
      amount: 42500,
      note: 'ส่งรอบเช้า GO WHOLESALE (อกลอกหนัง 500 กก.)',
    },
    {
      id: 'tx-2',
      date: isoOffset(0),
      type: 'expense',
      category: 'ค่าขนส่งรถห้องเย็น',
      amount: 4800,
      note: 'ค่าน้ำมันรถห้องเย็นสายบางใหญ่-นนทบุรี',
    },
    {
      id: 'tx-3',
      date: isoOffset(-1),
      type: 'income',
      category: 'ขายปีกไก่ (ปีกเต็ม/ปีกกลาง/ปีกบน)',
      amount: 36900,
      note: 'ปีกกลาง 5KG/ถุง ราคา 123 บ./กก.',
    },
    {
      id: 'tx-4',
      date: isoOffset(-1),
      type: 'expense',
      category: 'ซื้อวัตถุดิบไก่สด/ไก่ชำแหละ',
      amount: 24500,
      note: 'รับเข้าสต็อกรอบผลิตใหม่',
    },
    {
      id: 'tx-5',
      date: isoOffset(-2),
      type: 'income',
      category: 'ขายไก่ย่างเขาสวนกวาง',
      amount: 28400,
      note: 'ไก่ย่างหมักหนีบไม้ ไซส์ 7 ส่งตลาด',
    },
    {
      id: 'tx-6',
      date: isoOffset(-3),
      type: 'expense',
      category: 'ค่าบรรจุภัณฑ์/ถุง 5 กก.',
      amount: 6200,
      note: 'สั่งถุงแพ็ค 5KG และลังโฟม',
    },
    {
      id: 'tx-7',
      date: isoOffset(-4),
      type: 'income',
      category: 'ขายโครงไก่/ขาซี/เครื่องใน',
      amount: 19800,
      note: 'ขาซีตัดเล็บและเครื่องในผ่า',
    },
    {
      id: 'tx-8',
      date: isoOffset(-5),
      type: 'income',
      category: 'ขายไก่ขุนไหว้เจ้าแช่แข็ง',
      amount: 51000,
      note: 'โปรโมชั่น 85 บ./กก. จำนวน 600 กก.',
    },
    {
      id: 'tx-9',
      date: isoOffset(-5),
      type: 'expense',
      category: 'ค่าน้ำ/ค่าไฟ/ห้องเย็น',
      amount: 11400,
      note: 'ค่าไฟฟ้าห้องเย็นประจำรอบ',
    },
    {
      id: 'tx-10',
      date: isoOffset(-6),
      type: 'income',
      category: 'ขายชิ้นส่วนไก่สด (อก/สันใน/น่อง)',
      amount: 31200,
      note: 'น่องติดสะโพกคัดไซส์ M/L',
    },
  ];
}

export function getSeedBills(): CustomerBill[] {
  const today = isoOffset(0);
  return [
    {
      id: 'INV-691201',
      customer: 'ร้านไก่ย่างคุณสมชาย',
      date: today,
      items: ['ไก่ย่างเขาสวนกวาง (หมักหนีบไม้) (120)', 'T-ปีกกลาง 5KG/ถุง (30)'],
      totalKg: 150,
      discountPct: 5,
      netTotal: 16045.5,
      paid: true,
    },
    {
      id: 'INV-691202',
      customer: 'GO WHOLESALE สาขาบางใหญ่',
      date: today,
      items: ['T-เนื้ออกเดี่ยวลอกหนัง 5KG/ถุง (250)', 'T-น่องติดสะโพก 5KG/ถุง (M) (150)'],
      totalKg: 400,
      discountPct: 7,
      netTotal: 31666.5,
      paid: true,
    },
    {
      id: 'INV-691203',
      customer: 'ครัวเจ๊นิด ตลาดบางบัวทอง',
      date: today,
      items: ['T-สันใน 5KG/ถุง (50)', 'T-สะโพก 5KG/ถุง (30)'],
      totalKg: 80,
      discountPct: 0,
      netTotal: 7240.0,
      paid: false,
    },
  ];
}
