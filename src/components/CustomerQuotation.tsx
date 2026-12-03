import React, { useMemo, useState } from 'react';
import { INITIAL_QUOTE_ITEMS, LOGO_URL } from '../data/catalog';
import { I18N } from '../data/i18n';
import { Lang, QuoteItem, SavedQuotation } from '../types';
import { formatTHB, getDiscountRate, isoOffset } from '../utils/format';
import { SafeImage } from './SafeImage';

interface CustomerQuotationProps {
  lang: Lang;
  savedQuotations: SavedQuotation[];
  onSaveQuotation: (quote: SavedQuotation) => void;
  onDeleteQuotation: (id: string) => void;
}

export const CustomerQuotation: React.FC<CustomerQuotationProps> = ({
  lang,
  savedQuotations,
  onSaveQuotation,
  onDeleteQuotation,
}) => {
  const dict = I18N[lang];
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [quoteDate, setQuoteDate] = useState(isoOffset(0));
  const [items, setItems] = useState<QuoteItem[]>(() =>
    INITIAL_QUOTE_ITEMS.map((item) => ({ ...item }))
  );
  const [banner, setBanner] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it))
    );
  };

  const updateQty = (id: string, val: string) => {
    const qty = Math.max(0, parseFloat(val) || 0);
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, qty } : it))
    );
  };

  const summary = useMemo(() => {
    let totalKg = 0;
    let subtotalThb = 0;
    items.forEach((it) => {
      if (it.checked) {
        totalKg += it.qty;
        subtotalThb += it.price * it.qty;
      }
    });
    const rate = getDiscountRate(totalKg);
    const discountThb = subtotalThb * rate;
    const grandTotal = subtotalThb - discountThb;
    return {
      totalKg,
      subtotalThb,
      rate,
      discountPct: Math.round(rate * 100),
      discountThb,
      grandTotal,
      selectedItems: items.filter((it) => it.checked),
    };
  }, [items]);

  const buildQuotationObject = (): SavedQuotation => ({
    id: 'qt-' + Date.now(),
    customer: customerName.trim() || 'ลูกค้าทั่วไป',
    phone: customerPhone.trim() || '-',
    date: quoteDate,
    items: summary.selectedItems.map((it) => ({ ...it })),
    totalKg: summary.totalKg,
    discountPct: summary.discountPct,
    netTotal: summary.grandTotal,
  });

  const handleSave = () => {
    const quote = buildQuotationObject();
    onSaveQuotation(quote);
    setBanner(
      `บันทึกใบเสนอราคาสำหรับ "${quote.customer}" (${quote.items.length} รายการ) เรียบร้อยแล้ว!`
    );
  };

  const handleCopy = async () => {
    const cust = customerName.trim() || 'ลูกค้าทั่วไป';
    const lines = summary.selectedItems.map(
      (x) =>
        `- ${x.name}: ${x.qty} กก. × ${x.price} บ. = ${(x.qty * x.price).toLocaleString('th-TH')} บ.`
    );
    const text = [
      `ใบเสนอราคา บริษัท สยามฟีดแอนด์ฟู้ด จำกัด`,
      `เรียน: ${cust}${customerPhone ? ` (${customerPhone})` : ''}`,
      `วันที่: ${quoteDate}`,
      ...lines,
      `น้ำหนักรวม: ${summary.totalKg.toLocaleString('th-TH')} กก.`,
      summary.discountPct > 0
        ? `ส่วนลดปริมาณ (${summary.discountPct}%): -${formatTHB(summary.discountThb)}`
        : '',
      `มูลค่าเสนอราคาสุทธิ: ${formatTHB(summary.grandTotal)}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard fallback
    }
    setBanner('คัดลอกข้อความใบเสนอราคาไปยังคลิปบอร์ดแล้ว!');
  };

  const handleDownload = () => {
    const quote = buildQuotationObject();
    onSaveQuotation(quote);

    const rowsHtml = quote.items
      .map(
        (it, i) => `
      <tr>
        <td style="padding:8px;border:1px solid #E5BDB8;">${i + 1}</td>
        <td style="padding:8px;border:1px solid #E5BDB8;">${it.name}</td>
        <td style="padding:8px;border:1px solid #E5BDB8;">${it.pack}</td>
        <td style="padding:8px;border:1px solid #E5BDB8;text-align:right;">฿${it.price}</td>
        <td style="padding:8px;border:1px solid #E5BDB8;text-align:right;">${it.qty.toLocaleString('th-TH')}</td>
        <td style="padding:8px;border:1px solid #E5BDB8;text-align:right;">฿${(it.price * it.qty).toLocaleString('th-TH')}</td>
      </tr>`
      )
      .join('');

    const htmlDoc = `<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>ใบเสนอราคา - ${quote.customer}</title>
<style>body{font-family:'Noto Sans Thai',sans-serif;padding:32px;color:#281715;}h1{color:#A1000C;margin:0;}table{width:100%;border-collapse:collapse;margin-top:16px;}th{background:#FFF0EE;padding:8px;border:1px solid #E5BDB8;text-align:left;}</style>
</head><body>
<h1>บริษัท สยามฟีดแอนด์ฟู้ด จำกัด (ไก่นำโชค)</h1>
<p>85/198 ม.9 ต.บางเลน อ.บางใหญ่ จ.นนทบุรี 11140 | โทร. 02-0408244 FAX. 02-0408244 ต่อ 206</p>
<hr style="border:1px solid #A1000C;">
<p><strong>เรียน:</strong> ${quote.customer} | <strong>โทร:</strong> ${quote.phone} | <strong>วันที่:</strong> ${quote.date}</p>
<table><thead><tr><th>#</th><th>รายการสินค้า</th><th>Packaging</th><th style="text-align:right;">ราคา/กก.</th><th style="text-align:right;">จำนวน (กก.)</th><th style="text-align:right;">รวมเงิน</th></tr></thead><tbody>${rowsHtml}</tbody></table>
<div style="margin-top:20px;text-align:right;">
  <p>น้ำหนักรวม: <strong>${quote.totalKg.toLocaleString('th-TH')} กก.</strong></p>
  <p>ส่วนลดปริมาณ (${quote.discountPct}%): <strong>-${formatTHB(summary.discountThb)}</strong></p>
  <p style="font-size:20px;color:#A1000C;">มูลค่าเสนอราคาสุทธิ: <strong>${formatTHB(quote.netTotal)}</strong></p>
  <p style="margin-top:24px;">ผู้จัดการฝ่ายขายไก่สดภายในประเทศ: นรินทร์ ยุรยาตร์สัมพันธ์</p>
</div></body></html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quotation-${quote.customer.replace(/\s+/g, '_')}-${quote.date}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setBanner('บันทึกและดาวน์โหลดไฟล์ใบเสนอราคาเรียบร้อยแล้ว!');
  };

  const handleLoadSaved = (saved: SavedQuotation) => {
    setCustomerName(saved.customer);
    setCustomerPhone(saved.phone === '-' ? '' : saved.phone);
    setQuoteDate(saved.date);
    setItems((prev) =>
      prev.map((baseItem) => {
        const match = saved.items.find((s) => s.id === baseItem.id);
        return match
          ? { ...baseItem, checked: true, qty: match.qty }
          : { ...baseItem, checked: false };
      })
    );
    setBanner(`โหลดข้อมูลใบเสนอราคาของ "${saved.customer}" เข้าสู่แบบฟอร์มแล้ว`);
  };

  return (
    <main className="flex-1 max-w-5xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-lg pb-24 md:pb-gutter-lg flex flex-col gap-gutter-lg">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md no-print">
        <div>
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            {dict.quoteTitle}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {dict.quoteSubtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-brand-yellow transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              content_copy
            </span>
            <span>{dict.copyBtn}</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              save
            </span>
            <span>{dict.saveBtn}</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              download
            </span>
            <span>{dict.downloadBtn}</span>
          </button>
        </div>
      </div>

      {banner && (
        <div className="rounded-md p-gutter-md border bg-success-container border-success text-on-success-container text-body-sm no-print">
          {banner}
        </div>
      )}

      {/* Official Quotation Document Sheet */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
        {/* Company Letterhead */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-md border-b-2 border-light-primary">
          <div className="flex items-center gap-gutter-md">
            <SafeImage
              src={LOGO_URL}
              alt="โลโก้ไก่นำโชค"
              fallbackIcon="storefront"
              className="w-16 h-16 rounded-full object-cover border-2 border-brand-yellow shrink-0"
            />
            <div>
              <h3 className="font-headline text-headline-md text-light-primary">
                บริษัท สยามฟีดแอนด์ฟู้ด จำกัด
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {dict.companyAddress}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {dict.companyContact}
              </p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <span className="inline-block px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
              {dict.quoteBadge}
            </span>
            <p className="mt-1 font-mono text-mono-sm text-light-on-surface-variant">
              {dict.quotePeriod}
            </p>
          </div>
        </div>

        {/* Customer Metadata Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              {dict.custName}
            </span>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="เช่น บริษัท เอสแอนด์เอฟ ฟู้ดส์ จำกัด"
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              {dict.custPhone}
            </span>
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="086-xxx-xxxx"
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              {dict.quoteDate}
            </span>
            <input
              type="date"
              value={quoteDate}
              onChange={(e) => setQuoteDate(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
        </div>

        {/* Quotation Items Table */}
        <div className="overflow-x-auto border border-light-outline-variant rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
              <tr>
                <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                  {dict.colSelect}
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                  {dict.colProduct}
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant">
                  {dict.colPackSize}
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-right">
                  {dict.colPricePerKg}
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-right">
                  {dict.colQtyKg}
                </th>
                <th className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-right">
                  {dict.colLineTotal}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {items.map((it) => {
                const lineTotal = it.checked ? it.price * it.qty : 0;
                return (
                  <tr
                    key={it.id}
                    className={it.checked ? 'bg-light-surface-container-low' : ''}
                  >
                    <td className="px-gutter-md py-2.5">
                      <input
                        type="checkbox"
                        checked={it.checked}
                        onChange={() => toggleItem(it.id)}
                        className="rounded border-light-outline text-light-primary focus:ring-light-primary"
                      />
                    </td>
                    <td className="px-gutter-md py-2.5 font-label text-body-md text-light-on-surface">
                      {it.name}
                    </td>
                    <td className="px-gutter-md py-2.5 font-body text-body-sm text-light-on-surface-variant">
                      {it.pack}
                    </td>
                    <td className="px-gutter-md py-2.5 font-mono text-mono-sm text-right tabular-nums">
                      ฿{it.price}
                    </td>
                    <td className="px-gutter-md py-2.5 text-right">
                      <input
                        type="number"
                        min={0}
                        value={it.qty}
                        onChange={(e) => updateQty(it.id, e.target.value)}
                        className="w-20 rounded border border-light-outline-variant bg-light-surface-container-lowest px-2 py-1 text-right text-body-sm tabular-nums focus:border-light-primary focus:outline-none"
                      />
                    </td>
                    <td className="px-gutter-md py-2.5 font-label text-label-md text-right tabular-nums text-light-primary">
                      ฿{lineTotal.toLocaleString('th-TH')}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Summary & Official Terms */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
          <div className="md:col-span-7 rounded-lg bg-light-surface-container-low p-gutter-md text-body-sm text-light-on-surface-variant flex flex-col gap-1">
            <p className="font-label text-label-md text-light-on-surface">
              {dict.termsTitle}
            </p>
            <p>• ระยะเวลายืนราคา 15 วัน (รอบส่งมอบ 1–15 และ 16–31 ของเดือน)</p>
            <p>• Lead time: แจ้ง PO ยืนยันล่วงหน้า 3 วันก่อนวันจัดส่ง (ก่อน 12.00 น.)</p>
            <p>• อายุสินค้า 7 วันหลังจากวันผลิต • ปริมาณขั้นต่ำ 800 กก. (+/- 10%)</p>
            <p>• รอบจัดส่ง จันทร์–ศุกร์ • Credit term: ชำระเงินภายใน 2 วันหลังตรวจรับสินค้า</p>
          </div>

          <div className="md:col-span-5 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between text-body-sm">
              <span className="text-light-on-surface-variant">ช่วงราคาส่วนลด:</span>
              <span className="font-label text-light-primary">{dict.promoDetail}</span>
            </div>
            <div className="flex items-center justify-between text-body-md">
              <span className="text-light-on-surface-variant">{dict.selectedWeight}</span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                {summary.totalKg.toLocaleString('th-TH')} กก.
              </span>
            </div>
            <div className="flex items-center justify-between text-body-sm">
              <span className="text-light-on-surface-variant">{dict.subtotalLabel}</span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                {formatTHB(summary.subtotalThb)}
              </span>
            </div>
            <div className="flex items-center justify-between text-body-sm">
              <span className="text-success">
                {dict.volumeDiscountLabel} ({summary.discountPct}%)
              </span>
              <span className="font-mono text-mono-sm text-success tabular-nums">
                -{formatTHB(summary.discountThb)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant">
              <span className="font-label text-label-lg text-light-on-surface">
                {dict.netQuoteTotal}
              </span>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {formatTHB(summary.grandTotal)}
              </span>
            </div>
            <p className="pt-gutter-sm text-right text-body-sm text-light-on-surface-variant text-balance">
              {dict.salesManager}
            </p>
          </div>
        </div>
      </section>

      {/* Saved Quotations History */}
      {savedQuotations.length > 0 && (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md no-print">
          <h3 className="font-headline text-headline-sm text-light-on-surface">
            ประวัติใบเสนอราคาที่บันทึกไว้ ({savedQuotations.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {savedQuotations.map((sq) => (
              <div
                key={sq.id}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex items-center justify-between gap-gutter-sm"
              >
                <div className="min-w-0">
                  <p className="font-headline text-title-md text-light-on-surface truncate">
                    {sq.customer}
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                    {sq.date} • {sq.items.length} รายการ • {sq.totalKg.toLocaleString('th-TH')} กก.
                  </p>
                  <p className="font-label text-label-md text-light-primary tabular-nums">
                    {formatTHB(sq.netTotal)}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleLoadSaved(sq)}
                    className="px-3 py-1.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:bg-brand-yellow transition-colors"
                  >
                    เปิดดู
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteQuotation(sq.id)}
                    aria-label="ลบใบเสนอราคา"
                    className="w-8 h-8 rounded-md flex items-center justify-center text-light-on-surface-variant hover:bg-light-error-container hover:text-light-error transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      delete
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};
