import React, { useMemo, useRef, useState } from 'react';
import { CATEGORIES, PRODUCT_MENU_ITEMS } from '../data/catalog';
import { I18N } from '../data/i18n';
import { FirebaseConfig, Lang, Transaction, TxType } from '../types';
import { syncTransactionsToFirestore } from '../utils/firebaseClient';
import { formatTHB, formatTHBShort, formatThaiDate, isoOffset } from '../utils/format';
import { SafeImage } from './SafeImage';

interface SummaryDashboardProps {
  lang: Lang;
  transactions: Transaction[];
  firebaseConfig: FirebaseConfig;
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  onDeleteTransaction: (id: string) => void;
}

export const SummaryDashboard: React.FC<SummaryDashboardProps> = ({
  lang,
  transactions,
  firebaseConfig,
  onAddTransaction,
  onDeleteTransaction,
}) => {
  const dict = I18N[lang];
  const [selectedProduct, setSelectedProduct] = useState<string>('all');
  const [filterType, setFilterType] = useState<'all' | TxType>('all');

  // Form state (shared across desktop and mobile quick add)
  const [txType, setTxType] = useState<TxType>('income');
  const [txDate, setTxDate] = useState<string>(isoOffset(0));
  const [txAmount, setTxAmount] = useState<string>('');
  const [txCategory, setTxCategory] = useState<string>(CATEGORIES.income[0]);
  const [txNote, setTxNote] = useState<string>('');

  const [banner, setBanner] = useState<{ msg: string; isError: boolean } | null>(null);
  const [syncing, setSyncing] = useState(false);

  const amountInputRef = useRef<HTMLInputElement | null>(null);
  const formSectionRef = useRef<HTMLElement | null>(null);

  const showBanner = (msg: string, isError = false) => {
    setBanner({ msg, isError });
    window.setTimeout(() => {
      setBanner((prev) => (prev?.msg === msg ? null : prev));
    }, 4500);
  };

  const handleSelectProduct = (categoryKey: string) => {
    setSelectedProduct(categoryKey);
    if (categoryKey !== 'all') {
      setTxType('income');
      setTxCategory(categoryKey);
    }
  };

  const handleChangeTxType = (nextType: TxType) => {
    setTxType(nextType);
    const list = CATEGORIES[nextType];
    if (!list.includes(txCategory)) {
      setTxCategory(list[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(txAmount);
    if (!txDate || Number.isNaN(parsedAmount) || parsedAmount <= 0) return;

    onAddTransaction({
      date: txDate,
      type: txType,
      category: txCategory,
      amount: parsedAmount,
      note: txNote.trim() || '-',
    });

    setTxAmount('');
    setTxNote('');
    showBanner(`บันทึกรายการลงเครื่องเรียบร้อยแล้ว (${txCategory})`, false);
  };

  const handleSyncFirebase = async () => {
    if (!firebaseConfig.apiKey) {
      showBanner(
        'บันทึกข้อมูลในเครื่องเรียบร้อยแล้ว (กรุณาตั้งค่า Firebase API Key ที่หน้าเข้าสู่ระบบ Gmail เพื่อซิงค์คลาวด์ cmii-project)',
        false
      );
      return;
    }
    try {
      setSyncing(true);
      await syncTransactionsToFirestore(firebaseConfig, transactions);
      showBanner(
        `ซิงค์ข้อมูล ${transactions.length} รายการไปยัง Firebase (${firebaseConfig.projectId || 'cmii-project'}) สำเร็จ!`,
        false
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : '';
      showBanner(`เกิดข้อผิดพลาดในการซิงค์ Firebase: ${message}`, true);
    } finally {
      setSyncing(false);
    }
  };

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    amountInputRef.current?.focus();
  };

  const productFiltered = useMemo(() => {
    if (selectedProduct === 'all') return transactions;
    return transactions.filter((t) => t.category === selectedProduct);
  }, [transactions, selectedProduct]);

  const kpis = useMemo(() => {
    const today = isoOffset(0);
    const monthPrefix = today.slice(0, 7);
    let todayInc = 0;
    let todayExp = 0;
    let monthInc = 0;
    let monthExp = 0;

    productFiltered.forEach((t) => {
      const amt = Number(t.amount) || 0;
      if (t.date === today) {
        if (t.type === 'income') todayInc += amt;
        else todayExp += amt;
      }
      if (t.date && t.date.startsWith(monthPrefix)) {
        if (t.type === 'income') monthInc += amt;
        else monthExp += amt;
      }
    });

    return {
      today,
      todayInc,
      todayExp,
      monthInc,
      monthExp,
      net: monthInc - monthExp,
    };
  }, [productFiltered]);

  const chartDays = useMemo(() => {
    const days: { iso: string; label: string; income: number; expense: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const iso = isoOffset(-i);
      const dObj = new Date(`${iso}T00:00:00`);
      days.push({
        iso,
        label: `${dObj.getDate()}/${dObj.getMonth() + 1}`,
        income: 0,
        expense: 0,
      });
    }
    productFiltered.forEach((t) => {
      const found = days.find((d) => d.iso === t.date);
      if (found) {
        if (t.type === 'income') found.income += Number(t.amount) || 0;
        else found.expense += Number(t.amount) || 0;
      }
    });
    const maxVal = Math.max(1000, ...days.flatMap((d) => [d.income, d.expense]));
    return { days, maxVal };
  }, [productFiltered]);

  const tableRows = useMemo(() => {
    if (filterType === 'all') return productFiltered;
    return productFiltered.filter((t) => t.type === filterType);
  }, [productFiltered, filterType]);

  return (
    <div className="flex flex-col flex-1">
      {/* Desktop / Tablet Product-by-Product Visual Menu Bar */}
      <nav
        aria-label="แถบเมนูแยกรายโปรดักซ์"
        className="hidden md:block w-full bg-light-surface-container-low border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-3 flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-surface-variant flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                inventory_2
              </span>
              <span>{dict.productBarTitle}</span>
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-sm">
            {PRODUCT_MENU_ITEMS.map((item) => {
              const isActive = selectedProduct === item.categoryKey;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectProduct(item.categoryKey)}
                  className={`flex items-center gap-gutter-sm p-2 rounded-lg text-left transition-colors duration-150 ${
                    isActive
                      ? 'border-2 border-light-primary bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                  }`}
                >
                  <SafeImage
                    src={item.img}
                    alt={item.alt}
                    className="w-11 h-11 rounded-md object-cover shrink-0 bg-light-surface-container-lowest"
                  />
                  <div className="min-w-0">
                    <p className="font-label text-label-md truncate">{item.label}</p>
                    <p
                      className={`font-mono text-mono-sm tabular-nums truncate ${
                        isActive ? 'opacity-90' : 'text-light-primary'
                      }`}
                    >
                      {item.priceRange}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Product-by-Product Visual Menu Bar */}
      <nav
        aria-label="แถบเมนูแยกรายโปรดักซ์มือถือ"
        className="md:hidden w-full bg-light-surface-container-low border-b border-light-outline-variant px-gutter-md py-2.5 flex items-center gap-gutter-xs overflow-x-auto"
      >
        <div className="flex items-center gap-gutter-xs">
          {PRODUCT_MENU_ITEMS.map((item) => {
            const isActive = selectedProduct === item.categoryKey;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectProduct(item.categoryKey)}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left shrink-0 transition-colors ${
                  isActive
                    ? 'border-2 border-light-primary bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
                }`}
              >
                <SafeImage
                  src={item.img}
                  alt={item.alt}
                  className="w-8 h-8 rounded object-cover bg-light-surface-container-lowest shrink-0"
                />
                <div>
                  <p className="font-label text-label-sm whitespace-nowrap">{item.mobileLabel}</p>
                  <p
                    className={`font-mono text-mono-sm whitespace-nowrap ${
                      isActive ? 'opacity-90' : 'text-light-primary'
                    }`}
                  >
                    {item.mobilePriceRange}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MOBILE VIEW (< md) */}
      <main className="md:hidden flex-1 px-gutter-md py-gutter-md pb-24 flex flex-col gap-gutter-md">
        {banner && (
          <div
            className={`rounded-md p-gutter-md border text-body-sm ${
              banner.isError
                ? 'bg-light-error-container border-light-error text-light-on-error-container'
                : 'bg-success-container border-success text-on-success-container'
            }`}
          >
            {banner.msg}
          </div>
        )}

        {/* Net Profit Hero Card */}
        <section className="rounded-lg bg-light-primary-container text-light-on-primary p-gutter-lg flex flex-col gap-gutter-sm border-b-4 border-brand-yellow">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-light-on-primary-container">
              {kpis.net >= 0 ? dict.netProfitMonth : dict.netLossMonth}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
              {dict.currentMonthBadge}
            </span>
          </div>
          <p className="font-headline text-display-lg-mobile text-brand-yellow tabular-nums">
            {kpis.net >= 0 ? '+' : '-'}
            {formatTHB(Math.abs(kpis.net))}
          </p>
          <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs border-t border-light-primary">
            <div>
              <p className="font-body text-body-sm text-light-on-primary-container">
                {dict.monthIncome}
              </p>
              <p className="font-label text-label-lg text-light-on-primary tabular-nums">
                +{formatTHBShort(kpis.monthInc)}
              </p>
            </div>
            <div>
              <p className="font-body text-body-sm text-light-on-primary-container">
                {dict.monthExpense}
              </p>
              <p className="font-label text-label-lg text-light-on-primary tabular-nums">
                -{formatTHBShort(kpis.monthExp)}
              </p>
            </div>
          </div>
        </section>

        {/* Today Summary Row */}
        <section className="grid grid-cols-2 gap-gutter-sm">
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {dict.todayIncome}
            </span>
            <p className="font-headline text-headline-sm text-success tabular-nums">
              +{formatTHBShort(kpis.todayInc)}
            </p>
          </article>
          <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {dict.todayExpense}
            </span>
            <p className="font-headline text-headline-sm text-light-error tabular-nums">
              -{formatTHBShort(kpis.todayExp)}
            </p>
          </article>
        </section>

        {/* 7-Day Bar Chart Mobile */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-md text-light-on-surface">
              {dict.chartTitleMobile}
            </h2>
            <div className="flex items-center gap-gutter-sm text-label-sm">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-success" />
                {dict.incomeShort}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-light-primary" />
                {dict.expenseShort}
              </span>
            </div>
          </div>
          <div className="pt-gutter-sm">
            <div className="grid grid-cols-7 gap-1 items-end h-32 border-b border-light-outline-variant pb-1">
              {chartDays.days.map((d) => {
                const incPct = Math.max(6, Math.round((d.income / chartDays.maxVal) * 100));
                const expPct = Math.max(6, Math.round((d.expense / chartDays.maxVal) * 100));
                return (
                  <div key={d.iso} className="flex flex-col items-center justify-end h-full gap-1">
                    <div className="flex items-end gap-0.5 h-24">
                      <div
                        className="w-2 rounded-t-sm bg-success"
                        style={{ height: `${d.income > 0 ? incPct : 2}%` }}
                        title={`${dict.incomeLabel}: ${formatTHB(d.income)}`}
                      />
                      <div
                        className="w-2 rounded-t-sm bg-light-primary"
                        style={{ height: `${d.expense > 0 ? expPct : 2}%` }}
                        title={`${dict.expenseLabel}: ${formatTHB(d.expense)}`}
                      />
                    </div>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {d.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Quick Add Form Mobile */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-md text-light-on-surface">
            {dict.quickAddTitle}
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
            <div className="grid grid-cols-2 gap-gutter-xs p-1 rounded-md bg-light-surface-container-low">
              <button
                type="button"
                onClick={() => handleChangeTxType('income')}
                className={`py-1.5 rounded-sm font-label text-label-md transition-colors ${
                  txType === 'income'
                    ? 'bg-success text-on-success'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {dict.incomePlus}
              </button>
              <button
                type="button"
                onClick={() => handleChangeTxType('expense')}
                className={`py-1.5 rounded-sm font-label text-label-md transition-colors ${
                  txType === 'expense'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {dict.expenseMinus}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <input
                type="date"
                required
                value={txDate}
                onChange={(e) => setTxDate(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-sm tabular-nums"
              />
              <input
                type="number"
                step="0.01"
                min="0.01"
                required
                placeholder={dict.amountPlaceholderMobile}
                value={txAmount}
                onChange={(e) => setTxAmount(e.target.value)}
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-sm tabular-nums"
              />
            </div>

            <select
              value={txCategory}
              onChange={(e) => setTxCategory(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-sm"
            >
              {CATEGORIES[txType].map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <input
              type="text"
              placeholder={dict.notePlaceholderMobile}
              value={txNote}
              onChange={(e) => setTxNote(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-sm"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              {dict.saveTxBtn}
            </button>
          </form>
        </section>

        {/* Recent List Mobile */}
        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-title-md text-light-on-surface">
            {dict.recentTxTitleMobile}
          </h2>
          <div className="flex flex-col gap-gutter-xs">
            {productFiltered.slice(0, 6).map((t) => {
              const isInc = t.type === 'income';
              return (
                <div
                  key={t.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="font-label text-label-md text-light-on-surface truncate">
                      {t.category}
                    </p>
                    <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                      {t.date} • {t.note || '-'}
                    </p>
                  </div>
                  <span
                    className={`font-label text-label-lg tabular-nums whitespace-nowrap ${
                      isInc ? 'text-success' : 'text-light-error'
                    }`}
                  >
                    {isInc ? '+' : '-'}
                    {formatTHBShort(t.amount)}
                  </span>
                </div>
              );
            })}
            {productFiltered.length === 0 && (
              <p className="py-6 text-center text-body-sm text-light-on-surface-variant">
                {dict.emptyTable}
              </p>
            )}
          </div>
        </section>
      </main>

      {/* DESKTOP / TABLET VIEW (>= md) */}
      <main className="hidden md:flex flex-1 max-w-7xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-lg flex-col gap-gutter-lg">
        {/* Page Title & Quick Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              {dict.dashTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {dict.dashSubtitle} (
              <span className="font-mono text-mono-sm text-light-primary">
                {firebaseConfig.projectId || 'cmii-project'}
              </span>
              )
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              disabled={syncing}
              onClick={handleSyncFirebase}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-brand-yellow transition-colors duration-150 whitespace-nowrap disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                sync
              </span>
              <span>{syncing ? 'กำลังซิงค์...' : dict.syncFirebase}</span>
            </button>
            <button
              type="button"
              onClick={scrollToForm}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                add_circle
              </span>
              <span>{dict.addNewItem}</span>
            </button>
          </div>
        </div>

        {/* Sync / Feedback Banner */}
        {banner && (
          <div
            className={`rounded-md p-gutter-md border text-body-sm ${
              banner.isError
                ? 'bg-light-error-container border-light-error text-light-on-error-container'
                : 'bg-success-container border-success text-on-success-container'
            }`}
          >
            {banner.msg}
          </div>
        )}

        {/* 4 Summary KPI Cards */}
        <section
          aria-label="สรุปยอดเงิน"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
        >
          {/* Today Income */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between">
              <h3 className="font-label text-label-md text-light-on-surface-variant">
                {dict.todayIncome}
              </h3>
              <span className="w-9 h-9 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  trending_up
                </span>
              </span>
            </header>
            <div>
              <p className="font-headline text-headline-md text-success tabular-nums">
                +{formatTHB(kpis.todayInc)}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                ประจำวันที่ {formatThaiDate(kpis.today)}
              </p>
            </div>
          </article>

          {/* Today Expense */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between">
              <h3 className="font-label text-label-md text-light-on-surface-variant">
                {dict.todayExpense}
              </h3>
              <span className="w-9 h-9 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  trending_down
                </span>
              </span>
            </header>
            <div>
              <p className="font-headline text-headline-md text-light-error tabular-nums">
                -{formatTHB(kpis.todayExp)}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {dict.todayExpenseSub}
              </p>
            </div>
          </article>

          {/* Month Total */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between">
              <h3 className="font-label text-label-md text-light-on-surface-variant">
                {dict.monthTotal}
              </h3>
              <span className="w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_month
                </span>
              </span>
            </header>
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between text-body-sm">
                <span className="text-light-on-surface-variant">{dict.monthIncome}</span>
                <span className="font-label text-label-lg text-success tabular-nums">
                  +{formatTHB(kpis.monthInc)}
                </span>
              </div>
              <div className="flex items-center justify-between text-body-sm">
                <span className="text-light-on-surface-variant">{dict.monthExpense}</span>
                <span className="font-label text-label-lg text-light-error tabular-nums">
                  -{formatTHB(kpis.monthExp)}
                </span>
              </div>
            </div>
          </article>

          {/* Net Profit / Loss */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <header className="flex items-center justify-between">
              <h3 className="font-label text-label-md text-light-on-surface">
                {kpis.net >= 0 ? dict.netProfitMonth : dict.netLossMonth}
              </h3>
              <span className="w-9 h-9 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  account_balance_wallet
                </span>
              </span>
            </header>
            <div>
              <p
                className={`font-headline text-headline-md tabular-nums ${
                  kpis.net >= 0 ? 'text-success' : 'text-light-error'
                }`}
              >
                {kpis.net >= 0 ? '+' : '-'}
                {formatTHB(Math.abs(kpis.net))}
              </p>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {dict.netProfitSub}
              </p>
            </div>
          </article>
        </section>

        {/* Main 12-Col Grid: 7-Day Bar Chart + Add Transaction Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* 7-Day Income/Expense Bar Chart (7 cols) */}
          <section className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {dict.chartTitle}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {dict.chartSubtitle}
                </p>
              </div>
              <div className="flex items-center gap-gutter-md text-label-md">
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="w-3 h-3 rounded-sm bg-success" />
                  <span>{dict.incomeLabel}</span>
                </span>
                <span className="inline-flex items-center gap-gutter-xs">
                  <span className="w-3 h-3 rounded-sm bg-light-primary" />
                  <span>{dict.expenseLabel}</span>
                </span>
              </div>
            </div>

            <div className="w-full pt-gutter-md pb-gutter-xs">
              <div className="grid grid-cols-7 gap-gutter-sm items-end h-56 border-b border-light-outline-variant pb-2">
                {chartDays.days.map((d) => {
                  const incPct = Math.max(4, Math.round((d.income / chartDays.maxVal) * 100));
                  const expPct = Math.max(4, Math.round((d.expense / chartDays.maxVal) * 100));
                  return (
                    <div
                      key={d.iso}
                      className="flex flex-col items-center justify-end h-full gap-gutter-xs min-w-0"
                    >
                      <div className="w-full flex items-end justify-center gap-1 h-44">
                        <div
                          title={`${dict.incomeLabel}: ${formatTHB(d.income)}`}
                          className="w-3 sm:w-4 rounded-t-sm bg-success transition-all"
                          style={{ height: `${d.income > 0 ? incPct : 2}%` }}
                        />
                        <div
                          title={`${dict.expenseLabel}: ${formatTHB(d.expense)}`}
                          className="w-3 sm:w-4 rounded-t-sm bg-light-primary transition-all"
                          style={{ height: `${d.expense > 0 ? expPct : 2}%` }}
                        />
                      </div>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums truncate max-w-full">
                        {d.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-gutter-sm flex items-center justify-between text-body-sm text-light-on-surface-variant">
                <span>{dict.chartUnitNote}</span>
                <span className="tabular-nums">
                  {dict.chartMaxLabel}: {formatTHB(chartDays.maxVal)}
                </span>
              </div>
            </div>
          </section>

          {/* Add Transaction Form (5 cols) */}
          <section
            ref={formSectionRef}
            className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                {dict.addFormTitle}
              </h3>
              <span className="px-gutter-sm py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap">
                {dict.storageBadge}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              {/* Type Toggle */}
              <div className="grid grid-cols-2 gap-gutter-sm p-1 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                <button
                  type="button"
                  onClick={() => handleChangeTxType('income')}
                  className={`py-2 rounded-sm font-label text-label-lg transition-colors duration-150 ${
                    txType === 'income'
                      ? 'bg-success text-on-success'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  {dict.incomePlus}
                </button>
                <button
                  type="button"
                  onClick={() => handleChangeTxType('expense')}
                  className={`py-2 rounded-sm font-label text-label-lg transition-colors duration-150 ${
                    txType === 'expense'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  {dict.expenseMinus}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    {dict.dateLabel}
                  </span>
                  <input
                    type="date"
                    required
                    value={txDate}
                    onChange={(e) => setTxDate(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-md text-light-on-surface">
                    {dict.amountLabel}
                  </span>
                  <input
                    ref={amountInputRef}
                    type="number"
                    step="0.01"
                    min="0.01"
                    placeholder="0.00"
                    required
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  {dict.categoryLabel}
                </span>
                <select
                  required
                  value={txCategory}
                  onChange={(e) => setTxCategory(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  {CATEGORIES[txType].map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  {dict.noteLabel}
                </span>
                <input
                  type="text"
                  placeholder={dict.notePlaceholder}
                  value={txNote}
                  onChange={(e) => setTxNote(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  save
                </span>
                <span>{dict.saveTxBtn}</span>
              </button>
            </form>
          </section>
        </div>

        {/* Transactions Table */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                {dict.recentTxTitle}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {dict.recentTxSub}
              </p>
            </div>
            <div className="flex items-center gap-gutter-xs">
              {(
                [
                  { key: 'all', label: dict.filterAll },
                  { key: 'income', label: dict.filterIncome },
                  { key: 'expense', label: dict.filterExpense },
                ] as { key: 'all' | TxType; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilterType(tab.key)}
                  className={`px-gutter-md py-1.5 rounded-full font-label text-label-md whitespace-nowrap transition-colors ${
                    filterType === tab.key
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-light-outline-variant rounded-lg">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    {dict.colDate}
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    {dict.colType}
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    {dict.colCategory}
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant"
                  >
                    {dict.colNote}
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-right"
                  >
                    {dict.colAmount}
                  </th>
                  <th
                    scope="col"
                    className="px-gutter-md py-3 font-label text-label-md text-light-on-surface-variant text-center"
                  >
                    {dict.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {tableRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-gutter-md py-8 text-center text-body-md text-light-on-surface-variant"
                    >
                      {dict.emptyTable}
                    </td>
                  </tr>
                ) : (
                  tableRows.map((t) => {
                    const isInc = t.type === 'income';
                    return (
                      <tr
                        key={t.id}
                        className="hover:bg-light-surface-container-low transition-colors duration-150"
                      >
                        <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                          {formatThaiDate(t.date)}
                        </td>
                        <td className="px-gutter-md py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                              isInc
                                ? 'bg-success-container text-on-success-container'
                                : 'bg-light-error-container text-light-on-error-container'
                            }`}
                          >
                            {isInc ? dict.incomeLabel : dict.expenseLabel}
                          </span>
                        </td>
                        <td className="px-gutter-md py-3 font-body text-body-md text-light-on-surface">
                          {t.category}
                        </td>
                        <td className="px-gutter-md py-3 font-body text-body-sm text-light-on-surface-variant">
                          {t.note || '-'}
                        </td>
                        <td
                          className={`px-gutter-md py-3 font-label text-label-lg text-right tabular-nums whitespace-nowrap ${
                            isInc ? 'text-success' : 'text-light-error'
                          }`}
                        >
                          {isInc ? '+' : '-'}
                          {formatTHB(t.amount)}
                        </td>
                        <td className="px-gutter-md py-3 text-center">
                          <button
                            type="button"
                            onClick={() => onDeleteTransaction(t.id)}
                            aria-label="ลบรายการ"
                            className="inline-flex items-center justify-center w-8 h-8 rounded-md text-light-on-surface-variant hover:bg-light-error-container hover:text-light-error transition-colors"
                          >
                            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                              delete
                            </span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer (desktop) */}
      <footer className="hidden md:block w-full py-gutter-md px-gutter-md text-center text-body-sm text-light-on-surface-variant border-t border-light-outline-variant bg-light-surface-container-low">
        <p>
          บริษัท สยามฟีดแอนด์ฟู้ด จำกัด (ไก่นำโชค) • ข้อมูลบันทึกในเครื่องและซิงค์ Firebase:{' '}
          {firebaseConfig.projectId || 'cmii-project'}
        </p>
      </footer>
    </div>
  );
};
