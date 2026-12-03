import React, { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { I18N } from '../data/i18n';
import { CustomerBill, Lang, Transaction } from '../types';
import { formatTHB, getDiscountRate, isoOffset } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductOrderProps {
  lang: Lang;
  bills: CustomerBill[];
  onSubmitOrder: (
    transaction: Omit<Transaction, 'id'>,
    bill: CustomerBill
  ) => void;
  onToggleBillStatus: (billId: string) => void;
}

export const ProductOrder: React.FC<ProductOrderProps> = ({
  lang,
  bills,
  onSubmitOrder,
  onToggleBillStatus,
}) => {
  const dict = I18N[lang];
  const [searchQuery, setSearchQuery] = useState('');
  const [billSearch, setBillSearch] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [orderBanner, setOrderBanner] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.pack.toLowerCase().includes(q) ||
        p.cat.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const changeQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextVal = Math.max(0, (prev[id] || 0) + delta);
      const copy = { ...prev };
      if (nextVal === 0) {
        delete copy[id];
      } else {
        copy[id] = nextVal;
      }
      return copy;
    });
  };

  const cartStats = useMemo(() => {
    const entries = Object.entries(cart)
      .map(([id, qty]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        if (!product) return null;
        return { product, qty, subtotal: product.price * qty };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotalAmt = entries.reduce((acc, item) => acc + item.subtotal, 0);
    const totalQty = entries.reduce((acc, item) => acc + item.qty, 0);
    const rate = getDiscountRate(totalQty);
    const discountAmt = subtotalAmt * rate;
    const grandTotal = subtotalAmt - discountAmt;

    return {
      entries,
      subtotalAmt,
      totalQty,
      rate,
      discountAmt,
      grandTotal,
    };
  }, [cart]);

  const handleConfirmOrder = () => {
    if (cartStats.entries.length === 0) return;
    const customer = customerName.trim() || 'ลูกค้าทั่วไป';
    const firstCat = cartStats.entries[0].product.cat;
    const summaryParts = cartStats.entries.map(
      ({ product, qty }) => `${product.name} (${qty})`
    );
    const discountPct = Math.round(cartStats.rate * 100);
    const today = isoOffset(0);

    const newTx: Omit<Transaction, 'id'> = {
      date: today,
      type: 'income',
      category: firstCat,
      amount: cartStats.grandTotal,
      note: `คำสั่งซื้อ [${customer}]${discountPct > 0 ? ` (ลด ${discountPct}%)` : ''}: ${summaryParts.join(', ')}`,
    };

    const newBill: CustomerBill = {
      id: 'INV-' + String(Date.now()).slice(-6),
      customer,
      date: today,
      items: summaryParts,
      totalKg: cartStats.totalQty,
      discountPct,
      netTotal: cartStats.grandTotal,
      paid: false,
    };

    onSubmitOrder(newTx, newBill);
    setCart({});
    setCustomerName('');
    setOrderBanner(
      `บันทึกคำสั่งซื้อและเปิดบิลลูกค้า "${customer}" ยอดสุทธิ ${formatTHB(cartStats.grandTotal)} เรียบร้อยแล้ว!`
    );
  };

  const filteredBills = useMemo(() => {
    const q = billSearch.trim().toLowerCase();
    if (!q) return bills;
    return bills.filter(
      (b) =>
        b.customer.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q)
    );
  }, [bills, billSearch]);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-lg pb-24 md:pb-gutter-lg flex flex-col gap-gutter-lg">
      {/* Page Title & Product Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            {dict.orderTitle}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {dict.orderSubtitle}
          </p>
        </div>
        <div className="w-full sm:w-72">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={dict.searchProductPlaceholder}
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
          />
        </div>
      </div>

      {orderBanner && (
        <div className="rounded-md p-gutter-md border bg-success-container border-success text-on-success-container text-body-sm">
          {orderBanner}
        </div>
      )}

      {/* 12-Column Split: Product Catalog (8 cols) + Order Cart (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        {/* Product Grid */}
        <section className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {filteredProducts.map((p) => {
            const qty = cart[p.id] || 0;
            return (
              <article
                key={p.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex gap-gutter-md items-center"
              >
                <SafeImage
                  src={p.img}
                  alt={p.name}
                  className="w-20 h-20 rounded-md object-cover shrink-0 border border-light-outline-variant"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <h4 className="font-label text-label-lg text-light-on-surface truncate">
                    {p.name}
                  </h4>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {p.pack}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-headline text-title-md text-light-primary tabular-nums">
                      ฿{p.price}/{p.unit}
                    </span>
                    <div className="flex items-center gap-1">
                      {qty > 0 ? (
                        <>
                          <button
                            type="button"
                            onClick={() => changeQty(p.id, -5)}
                            aria-label="ลดจำนวน 5"
                            className="w-7 h-7 rounded bg-light-surface-container text-light-on-surface font-label hover:bg-light-surface-container-high transition-colors"
                          >
                            -
                          </button>
                          <span className="px-2 font-mono text-mono-sm tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => changeQty(p.id, 5)}
                            aria-label="เพิ่มจำนวน 5"
                            className="w-7 h-7 rounded bg-light-primary text-light-on-primary font-label hover:bg-light-primary-container transition-colors"
                          >
                            +
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => changeQty(p.id, 5)}
                          className="px-3 py-1 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:bg-brand-yellow transition-colors whitespace-nowrap"
                        >
                          {dict.addBtn}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
          {filteredProducts.length === 0 && (
            <p className="col-span-full py-8 text-center text-body-md text-light-on-surface-variant bg-light-surface-container-lowest border border-light-outline-variant rounded-lg">
              ไม่พบสินค้าที่ค้นหา
            </p>
          )}
        </section>

        {/* Order Summary Cart */}
        <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md lg:sticky lg:top-24">
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              {dict.cartTitle}
            </h3>
            <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-mono-sm whitespace-nowrap">
              {cartStats.entries.length} {dict.itemsCountUnit}
            </span>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              {dict.customerLabel}
            </span>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={dict.customerPlaceholder}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-gutter-xs max-h-64 overflow-y-auto divide-y divide-light-outline-variant">
            {cartStats.entries.length === 0 ? (
              <p className="py-4 text-center text-body-sm text-light-on-surface-variant">
                {dict.cartEmpty}
              </p>
            ) : (
              cartStats.entries.map(({ product, qty, subtotal }) => (
                <div
                  key={product.id}
                  className="py-2 flex items-center justify-between gap-2 text-body-sm"
                >
                  <div className="min-w-0">
                    <p className="font-label text-light-on-surface truncate">
                      {product.name}
                    </p>
                    <p className="text-light-on-surface-variant tabular-nums">
                      {qty} {product.unit} × ฿{product.price}
                    </p>
                  </div>
                  <span className="font-label text-light-primary tabular-nums whitespace-nowrap">
                    ฿{subtotal.toLocaleString('th-TH')}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant px-3 py-2 text-body-sm text-light-on-surface-variant flex items-center justify-between gap-2">
            <span>{dict.promoLabel}</span>
            <span className="font-label text-light-primary text-right">
              {dict.promoDetail}
            </span>
          </div>

          <div className="pt-gutter-sm border-t border-light-outline-variant flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between text-body-md">
              <span className="text-light-on-surface-variant">{dict.totalWeight}</span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                {cartStats.totalQty.toLocaleString('th-TH')} กก./ตัว
              </span>
            </div>
            <div className="flex items-center justify-between text-body-sm">
              <span className="text-light-on-surface-variant">{dict.subtotalLabel}</span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                {formatTHB(cartStats.subtotalAmt)}
              </span>
            </div>
            <div className="flex items-center justify-between text-body-sm">
              <span className="text-success">
                {dict.volumeDiscountLabel} ({Math.round(cartStats.rate * 100)}%)
              </span>
              <span className="font-mono text-mono-sm text-success tabular-nums">
                -{formatTHB(cartStats.discountAmt)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-light-outline-variant">
              <span className="font-label text-label-lg text-light-on-surface">
                {dict.totalAmount}
              </span>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {formatTHB(cartStats.grandTotal)}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={cartStats.entries.length === 0}
            onClick={handleConfirmOrder}
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_cart_checkout
            </span>
            <span>{dict.confirmOrderBtn}</span>
          </button>
        </aside>
      </div>

      {/* Customer-by-Customer Bills Section */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
          <div>
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              {dict.billsTitle}
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {dict.billsSubtitle}
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <input
              type="search"
              value={billSearch}
              onChange={(e) => setBillSearch(e.target.value)}
              placeholder={dict.billSearchPlaceholder}
              className="w-full sm:w-64 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-1.5 text-body-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {filteredBills.length === 0 ? (
            <p className="col-span-full py-6 text-center text-body-sm text-light-on-surface-variant">
              {dict.billsEmpty}
            </p>
          ) : (
            filteredBills.map((b) => (
              <article
                key={b.id}
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col justify-between gap-gutter-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-mono-sm text-light-primary">
                      {b.id}
                    </span>
                    <h4 className="font-headline text-title-md text-light-on-surface truncate">
                      {b.customer}
                    </h4>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {b.date}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleBillStatus(b.id)}
                    className={`px-2.5 py-1 rounded-full font-label text-label-sm shrink-0 transition-colors ${
                      b.paid
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-light-secondary-container text-light-on-secondary-container'
                    }`}
                  >
                    {b.paid ? dict.paidStatus : dict.unpaidStatus}
                  </button>
                </div>

                <div className="text-body-sm text-light-on-surface-variant border-t border-b border-light-outline-variant py-2 flex flex-col gap-0.5">
                  {b.items.map((it, idx) => (
                    <p key={idx} className="truncate">
                      • {it}
                    </p>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {b.totalKg} กก.
                    {b.discountPct > 0 ? ` (ลด ${b.discountPct}%)` : ''}
                  </span>
                  <span className="font-headline text-headline-sm text-light-primary tabular-nums">
                    {formatTHB(b.netTotal)}
                  </span>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
};
