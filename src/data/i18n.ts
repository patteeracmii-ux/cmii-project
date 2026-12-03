import { Lang } from '../types';

export interface TranslationDict {
  companyName: string;
  companyShort: string;
  appSubtitle: string;
  mobileSubtitle: string;
  navSummary: string;
  navSummaryMobile: string;
  navOrder: string;
  navOrderMobile: string;
  navQuote: string;
  navQuoteMobile: string;
  navGmail: string;
  navGmailMobile: string;
  // Dashboard
  dashTitle: string;
  dashSubtitle: string;
  syncFirebase: string;
  addNewItem: string;
  productBarTitle: string;
  todayIncome: string;
  todayExpense: string;
  todayExpenseSub: string;
  monthTotal: string;
  monthIncome: string;
  monthExpense: string;
  netProfitMonth: string;
  netLossMonth: string;
  netProfitSub: string;
  currentMonthBadge: string;
  chartTitle: string;
  chartTitleMobile: string;
  chartSubtitle: string;
  chartUnitNote: string;
  chartMaxLabel: string;
  incomeLabel: string;
  expenseLabel: string;
  incomeShort: string;
  expenseShort: string;
  addFormTitle: string;
  quickAddTitle: string;
  storageBadge: string;
  incomePlus: string;
  expenseMinus: string;
  dateLabel: string;
  amountLabel: string;
  amountPlaceholderMobile: string;
  categoryLabel: string;
  noteLabel: string;
  notePlaceholder: string;
  notePlaceholderMobile: string;
  saveTxBtn: string;
  recentTxTitle: string;
  recentTxTitleMobile: string;
  recentTxSub: string;
  filterAll: string;
  filterIncome: string;
  filterExpense: string;
  colDate: string;
  colType: string;
  colCategory: string;
  colNote: string;
  colAmount: string;
  colAction: string;
  emptyTable: string;
  // Product Order
  orderTitle: string;
  orderSubtitle: string;
  searchProductPlaceholder: string;
  cartTitle: string;
  itemsCountUnit: string;
  customerLabel: string;
  customerPlaceholder: string;
  cartEmpty: string;
  promoLabel: string;
  promoDetail: string;
  totalWeight: string;
  subtotalLabel: string;
  volumeDiscountLabel: string;
  totalAmount: string;
  confirmOrderBtn: string;
  addBtn: string;
  billsTitle: string;
  billsSubtitle: string;
  billSearchPlaceholder: string;
  billsEmpty: string;
  paidStatus: string;
  unpaidStatus: string;
  // Quotation
  quoteTitle: string;
  quoteSubtitle: string;
  copyBtn: string;
  saveBtn: string;
  downloadBtn: string;
  custName: string;
  custPhone: string;
  quoteDate: string;
  quoteBadge: string;
  quotePeriod: string;
  colSelect: string;
  colProduct: string;
  colPackSize: string;
  colPricePerKg: string;
  colQtyKg: string;
  colLineTotal: string;
  termsTitle: string;
  selectedWeight: string;
  netQuoteTotal: string;
  salesManager: string;
  // Sign In
  signInTitle: string;
  signInDesc: string;
  signInGoogleBtn: string;
  signInLocalBtn: string;
  fbSettingsTitle: string;
  fbSaveBtn: string;
  safeStorageNote: string;
  companyAddress: string;
  companyContact: string;
}

export const I18N: Record<Lang, TranslationDict> = {
  th: {
    companyName: 'บริษัท สยามฟีดแอนด์ฟู้ด จำกัด',
    companyShort: 'สยามฟีดแอนด์ฟู้ด',
    appSubtitle: 'บัญชีรายรับ-รายจ่าย ไก่นำโชค',
    mobileSubtitle: 'ระบบรายรับรายจ่าย • ไก่นำโชค',
    navSummary: 'หน้าสรุป',
    navSummaryMobile: 'หน้าสรุป',
    navOrder: 'เลือกซื้อสินค้า',
    navOrderMobile: 'สั่งซื้อ',
    navQuote: 'ใบเสนอราคา',
    navQuoteMobile: 'ใบเสนอราคา',
    navGmail: 'บัญชี Gmail',
    navGmailMobile: 'Gmail',
    dashTitle: 'สรุปภาพรวมการเงิน',
    dashSubtitle: 'ข้อมูลบันทึกอัตโนมัติในเครื่องและพร้อมซิงค์ไปยัง Firebase',
    syncFirebase: 'ซิงค์ Firebase',
    addNewItem: 'เพิ่มรายการใหม่',
    productBarTitle: 'เลือกดูตามสินค้า (ราคาอ้างอิงตามประกาศขาย)',
    todayIncome: 'รายรับวันนี้',
    todayExpense: 'รายจ่ายวันนี้',
    todayExpenseSub: 'ค่าวัตถุดิบและค่าใช้จ่ายวันนี้',
    monthTotal: 'ยอดรวมเดือนนี้',
    monthIncome: 'รายรับเดือนนี้',
    monthExpense: 'รายจ่ายเดือนนี้',
    netProfitMonth: 'กำไรสุทธิเดือนนี้',
    netLossMonth: 'ขาดทุนสุทธิเดือนนี้',
    netProfitSub: 'รายรับหักรายจ่ายประจำเดือน',
    currentMonthBadge: 'เดือนปัจจุบัน',
    chartTitle: 'กราฟแท่งสรุปรายรับรายจ่าย 7 วันล่าสุด',
    chartTitleMobile: 'กราฟรายรับ-รายจ่าย 7 วัน',
    chartSubtitle: 'เปรียบเทียบยอดรายรับและรายจ่ายรายวันย้อนหลัง 7 วัน',
    chartUnitNote: 'หน่วย: บาท (7 วันล่าสุด)',
    chartMaxLabel: 'สูงสุด',
    incomeLabel: 'รายรับ',
    expenseLabel: 'รายจ่าย',
    incomeShort: 'รับ',
    expenseShort: 'จ่าย',
    addFormTitle: 'บันทึกรายการใหม่',
    quickAddTitle: 'เพิ่มรายการด่วน',
    storageBadge: 'เก็บในเครื่อง + Firebase',
    incomePlus: 'รายรับ (+)',
    expenseMinus: 'รายจ่าย (-)',
    dateLabel: 'วันที่',
    amountLabel: 'จำนวนเงิน (บาท)',
    amountPlaceholderMobile: 'จำนวนเงิน (฿)',
    categoryLabel: 'หมวดหมู่',
    noteLabel: 'โน้ต / รายละเอียดเพิ่มเติม',
    notePlaceholder: 'เช่น ส่งลูกค้า GO WHOLESALE 800 กก.',
    notePlaceholderMobile: 'โน้ตเพิ่มเติม...',
    saveTxBtn: 'บันทึกรายการ',
    recentTxTitle: 'รายการบันทึกล่าสุด',
    recentTxTitleMobile: 'รายการล่าสุด',
    recentTxSub: 'แสดงรายการรายรับและรายจ่ายทั้งหมดของบริษัท สยามฟีดแอนด์ฟู้ด จำกัด',
    filterAll: 'ทั้งหมด',
    filterIncome: 'รายรับ',
    filterExpense: 'รายจ่าย',
    colDate: 'วันที่',
    colType: 'ประเภท',
    colCategory: 'หมวดหมู่',
    colNote: 'โน้ต',
    colAmount: 'จำนวนเงิน',
    colAction: 'จัดการ',
    emptyTable: 'ยังไม่มีรายการในหมวดนี้',
    orderTitle: 'เลือกซื้อสินค้าเนื้อไก่สด & แปรรูป',
    orderSubtitle: 'ราคาอ้างอิงตามประกาศขายรอบปัจจุบัน (บันทึกคำสั่งซื้อเข้าบัญชีรายรับอัตโนมัติ)',
    searchProductPlaceholder: 'ค้นหาชื่อสินค้า...',
    cartTitle: 'สรุปคำสั่งซื้อ',
    itemsCountUnit: 'รายการ',
    customerLabel: 'ชื่อลูกค้า / ร้านค้า',
    customerPlaceholder: 'เช่น ร้านไก่ย่างคุณสมชาย',
    cartEmpty: 'ยังไม่ได้เลือกสินค้า',
    promoLabel: 'โปรโมชั่นปริมาณ:',
    promoDetail: '100 กก.+ ลด 5% • 200 กก.+ ลด 7%',
    totalWeight: 'น้ำหนักรวม',
    subtotalLabel: 'ยอดก่อนส่วนลด',
    volumeDiscountLabel: 'ส่วนลดปริมาณ',
    totalAmount: 'ยอดรวมสุทธิ',
    confirmOrderBtn: 'ยืนยันสั่งซื้อและบันทึกบัญชี',
    addBtn: 'เพิ่ม 5 กก.',
    billsTitle: 'รายการสั่งซื้อแยกบิลลูกค้ารายคน',
    billsSubtitle: 'ติดตามบิลสั่งซื้อของลูกค้าแต่ละราย พร้อมส่วนลดปริมาณและสถานะการชำระเงิน',
    billSearchPlaceholder: 'ค้นหาชื่อลูกค้า / เลขที่บิล...',
    billsEmpty: 'ไม่พบบิลลูกค้าที่ค้นหา',
    paidStatus: 'ชำระแล้ว',
    unpaidStatus: 'ค้างชำระ',
    quoteTitle: 'สร้างใบเสนอราคาให้ลูกค้า',
    quoteSubtitle: 'ต้นแบบจากประกาศราคาขายสินค้า บริษัท สยามฟีดแอนด์ฟู้ด จำกัด (เสนอราคา 69)',
    copyBtn: 'คัดลอกใบเสนอราคา',
    saveBtn: 'บันทึกใบเสนอราคา',
    downloadBtn: 'ดาวน์โหลดใบเสนอราคา',
    custName: 'ชื่อลูกค้า / บริษัทคู่ค้า',
    custPhone: 'เบอร์ติดต่อ',
    quoteDate: 'วันที่เสนอราคา',
    quoteBadge: 'ประกาศราคาชิ้นส่วนไก่ชำแหละ',
    quotePeriod: 'รอบวันที่ 1 – 15 ธันวาคม 2569',
    colSelect: 'เลือก',
    colProduct: 'รายการสินค้า',
    colPackSize: 'Packaging / ไซส์',
    colPricePerKg: 'ราคา (บาท/กก.)',
    colQtyKg: 'จำนวน (กก.)',
    colLineTotal: 'รวมเงิน (บาท)',
    termsTitle: 'หมายเหตุและเงื่อนไขการสั่งซื้อ:',
    selectedWeight: 'น้ำหนักรวมที่เลือก',
    netQuoteTotal: 'มูลค่าเสนอราคาสุทธิ',
    salesManager: 'ผู้จัดการฝ่ายขายไก่สดภายในประเทศ: นรินทร์ ยุรยาตร์สัมพันธ์',
    signInTitle: 'เข้าสู่ระบบบัญชีรายรับรายจ่าย',
    signInDesc: 'ลงชื่อเข้าใช้ด้วยบัญชี Gmail เพื่อซิงค์ข้อมูลยอดขายชิ้นส่วนไก่สดและค่าใช้จ่ายไปยัง Firebase Project:',
    signInGoogleBtn: 'เข้าสู่ระบบด้วย Gmail (Google)',
    signInLocalBtn: 'ใช้งานแบบบันทึกในเครื่องทันที',
    fbSettingsTitle: 'ตั้งค่าการเชื่อมต่อ Firebase (cmii-project)',
    fbSaveBtn: 'บันทึกค่า Firebase',
    safeStorageNote: 'ข้อมูลปลอดภัยทั้งในเครื่องและคลาวด์',
    companyAddress: '85/198 ม.9 ต.บางเลน อ.บางใหญ่ จ.นนทบุรี 11140',
    companyContact: 'โทร. 02-0408244 FAX. 02-0408244 ต่อ 206',
  },
  en: {
    companyName: 'Siam Feed & Food Co., Ltd.',
    companyShort: 'Siam Feed & Food',
    appSubtitle: 'Income & Expense • Kai Num Chok',
    mobileSubtitle: 'Accounting • Kai Num Chok',
    navSummary: 'Summary',
    navSummaryMobile: 'Summary',
    navOrder: 'Order Products',
    navOrderMobile: 'Order',
    navQuote: 'Quotation',
    navQuoteMobile: 'Quotation',
    navGmail: 'Gmail Account',
    navGmailMobile: 'Gmail',
    dashTitle: 'Financial Overview',
    dashSubtitle: 'Auto-saved locally & ready to sync with Firebase',
    syncFirebase: 'Sync Firebase',
    addNewItem: 'Add New Entry',
    productBarTitle: 'Filter by Product Line (Official Price Reference)',
    todayIncome: "Today's Income",
    todayExpense: "Today's Expense",
    todayExpenseSub: 'Raw materials & daily expenses',
    monthTotal: 'Monthly Summary',
    monthIncome: 'Monthly Income',
    monthExpense: 'Monthly Expense',
    netProfitMonth: 'Monthly Net Profit',
    netLossMonth: 'Monthly Net Loss',
    netProfitSub: 'Monthly income minus expenses',
    currentMonthBadge: 'Current Month',
    chartTitle: '7-Day Income & Expense Bar Chart',
    chartTitleMobile: '7-Day Income & Expense',
    chartSubtitle: 'Daily comparison over the past 7 days',
    chartUnitNote: 'Unit: THB (Last 7 days)',
    chartMaxLabel: 'Peak',
    incomeLabel: 'Income',
    expenseLabel: 'Expense',
    incomeShort: 'In',
    expenseShort: 'Out',
    addFormTitle: 'Record Transaction',
    quickAddTitle: 'Quick Add',
    storageBadge: 'Local + Firebase',
    incomePlus: 'Income (+)',
    expenseMinus: 'Expense (-)',
    dateLabel: 'Date',
    amountLabel: 'Amount (THB)',
    amountPlaceholderMobile: 'Amount (฿)',
    categoryLabel: 'Category',
    noteLabel: 'Note / Details',
    notePlaceholder: 'e.g., GO WHOLESALE delivery 800 kg',
    notePlaceholderMobile: 'Additional note...',
    saveTxBtn: 'Save Transaction',
    recentTxTitle: 'Recent Transactions',
    recentTxTitleMobile: 'Recent Entries',
    recentTxSub: 'Complete income and expense ledger for Siam Feed & Food Co., Ltd.',
    filterAll: 'All',
    filterIncome: 'Income',
    filterExpense: 'Expense',
    colDate: 'Date',
    colType: 'Type',
    colCategory: 'Category',
    colNote: 'Note',
    colAmount: 'Amount',
    colAction: 'Action',
    emptyTable: 'No transactions in this category',
    orderTitle: 'Order Fresh & Processed Chicken',
    orderSubtitle: 'Prices follow the current official price list (auto-saved as income)',
    searchProductPlaceholder: 'Search products...',
    cartTitle: 'Order Summary',
    itemsCountUnit: 'items',
    customerLabel: 'Customer / Shop Name',
    customerPlaceholder: 'e.g., Khun Somchai Grilled Chicken',
    cartEmpty: 'No products selected yet',
    promoLabel: 'Volume Tier:',
    promoDetail: '100+ kg 5% off • 200+ kg 7% off',
    totalWeight: 'Total Weight',
    subtotalLabel: 'Subtotal',
    volumeDiscountLabel: 'Volume Discount',
    totalAmount: 'Grand Total',
    confirmOrderBtn: 'Confirm Order & Record Income',
    addBtn: 'Add 5 kg',
    billsTitle: 'Customer-by-Customer Order Bills',
    billsSubtitle: 'Track individual customer invoices, volume discounts, and payment status',
    billSearchPlaceholder: 'Search customer / bill ID...',
    billsEmpty: 'No matching customer bills found',
    paidStatus: 'Paid',
    unpaidStatus: 'Unpaid',
    quoteTitle: 'Create Customer Quotation',
    quoteSubtitle: 'Based on Official Chicken Price List (Quotation 69)',
    copyBtn: 'Copy Quotation',
    saveBtn: 'Save Quotation',
    downloadBtn: 'Download Quotation',
    custName: 'Customer / Company Name',
    custPhone: 'Phone Number',
    quoteDate: 'Quotation Date',
    quoteBadge: 'Official Fresh Chicken Price List',
    quotePeriod: 'Period: 1 – 15 Dec 2026',
    colSelect: 'Pick',
    colProduct: 'Product Item',
    colPackSize: 'Packaging / Size',
    colPricePerKg: 'Price (THB/kg)',
    colQtyKg: 'Qty (kg)',
    colLineTotal: 'Total (THB)',
    termsTitle: 'Terms & Conditions:',
    selectedWeight: 'Selected Total Weight',
    netQuoteTotal: 'Net Quotation Total',
    salesManager: 'Domestic Fresh Chicken Sales Manager: Narin Yurayatsamphan',
    signInTitle: 'Sign In to Accounting System',
    signInDesc: 'Sign in with Gmail to sync fresh chicken sales and expense records to Firebase Project:',
    signInGoogleBtn: 'Sign in with Gmail (Google)',
    signInLocalBtn: 'Continue in Local Mode Now',
    fbSettingsTitle: 'Firebase Connection Settings (cmii-project)',
    fbSaveBtn: 'Save Firebase Config',
    safeStorageNote: 'Data secured locally & in cloud',
    companyAddress: '85/198 Moo 9, Bang Len, Bang Yai, Nonthaburi 11140',
    companyContact: 'Tel. 02-0408244 FAX. 02-0408244 ext. 206',
  },
  my: {
    companyName: 'Siam Feed & Food Co., Ltd.',
    companyShort: 'Siam Feed & Food',
    appSubtitle: 'ဝင်ငွေနှင့် ထွက်ငွေစာရင်း • Kai Num Chok',
    mobileSubtitle: 'ဝင်ငွေထွက်ငွေ • Kai Num Chok',
    navSummary: 'အကျဉ်းချုပ်',
    navSummaryMobile: 'အကျဉ်းချုပ်',
    navOrder: 'ကုန်ပစ္စည်းမှာယူရန်',
    navOrderMobile: 'မှာယူရန်',
    navQuote: 'ဈေးနှုန်းကမ်းလှမ်းလွှာ',
    navQuoteMobile: 'ကမ်းလှမ်းလွှာ',
    navGmail: 'Gmail အကောင့်',
    navGmailMobile: 'Gmail',
    dashTitle: 'ဘဏ္ဍာရေး အကျဉ်းချုပ်',
    dashSubtitle: 'စက်ထဲတွင် အလိုအလျောက်သိမ်းဆည်းပြီး Firebase သို့ ချိတ်ဆက်ရန်အသင့်',
    syncFirebase: 'Firebase ချိတ်ဆက်ရန်',
    addNewItem: 'စာရင်းအသစ်ထည့်ရန်',
    productBarTitle: 'ကုန်ပစ္စည်းအလိုက် ကြည့်ရန် (တရားဝင်ဈေးနှုန်း)',
    todayIncome: 'ယနေ့ဝင်ငွေ',
    todayExpense: 'ယနေ့ထွက်ငွေ',
    todayExpenseSub: 'ကုန်ကြမ်းနှင့် နေ့စဉ်အသုံးစရိတ်',
    monthTotal: 'ယခုလ စုစုပေါင်း',
    monthIncome: 'ယခုလ ဝင်ငွေ',
    monthExpense: 'ယခုလ ထွက်ငွေ',
    netProfitMonth: 'ယခုလ အသားတင်အမြတ်',
    netLossMonth: 'ယခုလ အသားတင်အရှုံး',
    netProfitSub: 'လစဉ် ဝင်ငွေမှ ထွက်ငွေနှုတ်ပြီး',
    currentMonthBadge: 'ယခုလ',
    chartTitle: '၇ ရက်အတွင်း ဝင်ငွေ-ထွက်ငွေ ဂရပ်',
    chartTitleMobile: '၇ ရက် ဝင်ငွေ-ထွက်ငွေ',
    chartSubtitle: 'လွန်ခဲ့သော ၇ ရက်အတွင်း နေ့စဉ်နှိုင်းယှဉ်ချက်',
    chartUnitNote: 'ယူနစ်: ဘတ် (၇ ရက်)',
    chartMaxLabel: 'အများဆုံး',
    incomeLabel: 'ဝင်ငွေ',
    expenseLabel: 'ထွက်ငွေ',
    incomeShort: 'ဝင်',
    expenseShort: 'ထွက်',
    addFormTitle: 'စာရင်းအသစ်သွင်းရန်',
    quickAddTitle: 'အမြန်စာရင်းသွင်းရန်',
    storageBadge: 'စက်ထဲ + Firebase',
    incomePlus: 'ဝင်ငွေ (+)',
    expenseMinus: 'ထွက်ငွေ (-)',
    dateLabel: 'ရက်စွဲ',
    amountLabel: 'ငွေပမာဏ (ဘတ်)',
    amountPlaceholderMobile: 'ငွေပမာဏ (฿)',
    categoryLabel: 'အမျိုးအစား',
    noteLabel: 'မှတ်ချက်',
    notePlaceholder: 'ဥပမာ GO WHOLESALE သို့ ၈၀၀ ကီလို ပို့ဆောင်',
    notePlaceholderMobile: 'မှတ်ချက်...',
    saveTxBtn: 'စာရင်းသိမ်းမည်',
    recentTxTitle: 'နောက်ဆုံးစာရင်းများ',
    recentTxTitleMobile: 'နောက်ဆုံးစာရင်း',
    recentTxSub: 'Siam Feed & Food Co., Ltd. ၏ ဝင်ငွေနှင့် ထွက်ငွေစာရင်းအားလုံး',
    filterAll: 'အားလုံး',
    filterIncome: 'ဝင်ငွေ',
    filterExpense: 'ထွက်ငွေ',
    colDate: 'ရက်စွဲ',
    colType: 'အမျိုးအစား',
    colCategory: 'ကဏ္ဍ',
    colNote: 'မှတ်ချက်',
    colAmount: 'ငွေပမာဏ',
    colAction: 'စီမံရန်',
    emptyTable: 'ဤကဏ္ဍတွင် စာရင်းမရှိသေးပါ',
    orderTitle: 'ကြက်သားနှင့် ထုတ်ကုန်များ မှာယူရန်',
    orderSubtitle: 'လက်ရှိတရားဝင်ဈေးနှုန်းစာရင်းအတိုင်း (ဝင်ငွေစာရင်းသို့ အလိုအလျောက်သိမ်းမည်)',
    searchProductPlaceholder: 'ကုန်ပစ္စည်း ရှာဖွေရန်...',
    cartTitle: 'မှာယူမှုအကျဉ်းချုပ်',
    itemsCountUnit: 'မျိုး',
    customerLabel: 'ဖောက်သည် / ဆိုင်အမည်',
    customerPlaceholder: 'ဥပမာ Somchai ကြက်ကင်ဆိုင်',
    cartEmpty: 'ကုန်ပစ္စည်း မရွေးရသေးပါ',
    promoLabel: 'ပမာဏလျှော့ဈေး:',
    promoDetail: '100 kg+ 5% • 200 kg+ 7%',
    totalWeight: 'စုစုပေါင်းအလေးချိန်',
    subtotalLabel: 'လျှော့ဈေးမတိုင်မီ',
    volumeDiscountLabel: 'ပမာဏလျှော့ဈေး',
    totalAmount: 'စုစုပေါင်းငွေ',
    confirmOrderBtn: 'မှာယူမှုအတည်ပြုပြီး စာရင်းသွင်းမည်',
    addBtn: '5 kg ထည့်ရန်',
    billsTitle: 'ဖောက်သည်အလိုက် ဘေလ်စာရင်းများ',
    billsSubtitle: 'ဖောက်သည်တစ်ဦးချင်းစီ၏ မှာယူမှုဘေလ်နှင့် ငွေပေးချေမှုအခြေအနေ',
    billSearchPlaceholder: 'ဖောက်သည်အမည် / ဘေလ်နံပါတ် ရှာရန်...',
    billsEmpty: 'ရှာဖွေသော ဘေလ်မတွေ့ပါ',
    paidStatus: 'ငွေချေပြီး',
    unpaidStatus: 'ငွေကျန်',
    quoteTitle: 'ဖောက်သည်အတွက် ဈေးနှုန်းကမ်းလှမ်းလွှာ ဖန်တီးရန်',
    quoteSubtitle: 'တရားဝင် ကြက်သားဈေးနှုန်းစာရင်း (Quotation 69) ကို အခြေခံသည်',
    copyBtn: 'ကမ်းလှမ်းလွှာ ကူးယူမည်',
    saveBtn: 'ကမ်းလှမ်းလွှာ သိမ်းမည်',
    downloadBtn: 'ဒေါင်းလုဒ်ဆွဲမည်',
    custName: 'ဖောက်သည် / ကုမ္ပဏီအမည်',
    custPhone: 'ဖုန်းနံပါတ်',
    quoteDate: 'ကမ်းလှမ်းသည့်ရက်စွဲ',
    quoteBadge: 'ကြက်သားအစိတ်အပိုင်း တရားဝင်ဈေးနှုန်း',
    quotePeriod: '၁ – ၁၅ ဒီဇင်ဘာ ၂၀၂၆',
    colSelect: 'ရွေးရန်',
    colProduct: 'ကုန်ပစ္စည်းအမည်',
    colPackSize: 'ထုပ်ပိုးမှု / အရွယ်',
    colPricePerKg: 'ဈေးနှုန်း (฿/kg)',
    colQtyKg: 'ပမာဏ (kg)',
    colLineTotal: 'စုစုပေါင်း (฿)',
    termsTitle: 'စည်းကမ်းချက်များ:',
    selectedWeight: 'ရွေးချယ်ထားသော အလေးချိန်',
    netQuoteTotal: 'စုစုပေါင်းကမ်းလှမ်းငွေ',
    salesManager: 'ပြည်တွင်းကြက်သားအရောင်းမန်နေဂျာ: Narin Yurayatsamphan',
    signInTitle: 'ဝင်ငွေ-ထွက်ငွေစာရင်းသို့ ဝင်ရောက်ရန်',
    signInDesc: 'ကြက်သားအရောင်းနှင့် အသုံးစရိတ်များကို Firebase Project သို့ ချိတ်ဆက်ရန် Gmail ဖြင့် ဝင်ရောက်ပါ:',
    signInGoogleBtn: 'Gmail (Google) ဖြင့် ဝင်ရောက်မည်',
    signInLocalBtn: 'စက်ထဲတွင်သာ ချက်ချင်းသုံးမည်',
    fbSettingsTitle: 'Firebase ချိတ်ဆက်မှု ဆက်တင် (cmii-project)',
    fbSaveBtn: 'Firebase ဆက်တင် သိမ်းမည်',
    safeStorageNote: 'စက်ထဲနှင့် Cloud တွင် လုံခြုံစွာ သိမ်းဆည်းထားသည်',
    companyAddress: '85/198 Moo 9, Bang Len, Bang Yai, Nonthaburi 11140',
    companyContact: 'Tel. 02-0408244 FAX. 02-0408244 ext. 206',
  },
};
