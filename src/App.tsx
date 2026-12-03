import { useEffect, useState } from 'react';
import { AppHeader, MobileBottomNav } from './components/AppHeader';
import { CustomerQuotation } from './components/CustomerQuotation';
import { ProductOrder } from './components/ProductOrder';
import { SignInGmail } from './components/SignInGmail';
import { SummaryDashboard } from './components/SummaryDashboard';
import {
  CustomerBill,
  FirebaseConfig,
  Lang,
  PageView,
  SavedQuotation,
  Transaction,
  UserProfile,
} from './types';
import {
  loadBills,
  loadFirebaseConfig,
  loadLang,
  loadQuotations,
  loadTransactions,
  loadUser,
  saveBills,
  saveFirebaseConfig,
  saveLang,
  saveQuotations,
  saveTransactions,
  saveUser,
} from './utils/storage';

function getInitialView(): PageView {
  const hash = window.location.hash.replace('#', '');
  if (
    hash === 'dashboard' ||
    hash === 'order' ||
    hash === 'quotation' ||
    hash === 'signin'
  ) {
    return hash;
  }
  return 'dashboard';
}

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>(getInitialView);
  const [lang, setLang] = useState<Lang>(loadLang);
  const [transactions, setTransactions] = useState<Transaction[]>(loadTransactions);
  const [bills, setBills] = useState<CustomerBill[]>(loadBills);
  const [quotations, setQuotations] = useState<SavedQuotation[]>(loadQuotations);
  const [user, setUser] = useState<UserProfile>(loadUser);
  const [firebaseConfig, setFirebaseConfig] =
    useState<FirebaseConfig>(loadFirebaseConfig);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentView(getInitialView());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (view: PageView) => {
    setCurrentView(view);
    if (window.location.hash !== `#${view}`) {
      window.location.hash = view;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeLang = (nextLang: Lang) => {
    setLang(nextLang);
    saveLang(nextLang);
  };

  const handleAddTransaction = (tx: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Date.now()}`,
    };
    setTransactions((prev) => {
      const next = [newTx, ...prev];
      saveTransactions(next);
      return next;
    });
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveTransactions(next);
      return next;
    });
  };

  const handleSubmitOrder = (
    tx: Omit<Transaction, 'id'>,
    bill: CustomerBill
  ) => {
    handleAddTransaction(tx);
    setBills((prev) => {
      const next = [bill, ...prev];
      saveBills(next);
      return next;
    });
  };

  const handleToggleBillStatus = (billId: string) => {
    setBills((prev) => {
      const next = prev.map((b) =>
        b.id === billId ? { ...b, paid: !b.paid } : b
      );
      saveBills(next);
      return next;
    });
  };

  const handleSaveQuotation = (quote: SavedQuotation) => {
    setQuotations((prev) => {
      const next = [quote, ...prev];
      saveQuotations(next);
      return next;
    });
  };

  const handleDeleteQuotation = (id: string) => {
    setQuotations((prev) => {
      const next = prev.filter((q) => q.id !== id);
      saveQuotations(next);
      return next;
    });
  };

  const handleSaveFirebaseConfig = (cfg: FirebaseConfig) => {
    setFirebaseConfig(cfg);
    saveFirebaseConfig(cfg);
  };

  const handleSignInComplete = (profile: UserProfile) => {
    setUser(profile);
    saveUser(profile);
    handleNavigate('dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <AppHeader
        currentView={currentView}
        onNavigate={handleNavigate}
        lang={lang}
        onChangeLang={handleChangeLang}
        user={user}
      />

      {currentView === 'dashboard' && (
        <SummaryDashboard
          lang={lang}
          transactions={transactions}
          firebaseConfig={firebaseConfig}
          onAddTransaction={handleAddTransaction}
          onDeleteTransaction={handleDeleteTransaction}
        />
      )}

      {currentView === 'order' && (
        <ProductOrder
          lang={lang}
          bills={bills}
          onSubmitOrder={handleSubmitOrder}
          onToggleBillStatus={handleToggleBillStatus}
        />
      )}

      {currentView === 'quotation' && (
        <CustomerQuotation
          lang={lang}
          savedQuotations={quotations}
          onSaveQuotation={handleSaveQuotation}
          onDeleteQuotation={handleDeleteQuotation}
        />
      )}

      {currentView === 'signin' && (
        <SignInGmail
          lang={lang}
          firebaseConfig={firebaseConfig}
          onSaveFirebaseConfig={handleSaveFirebaseConfig}
          onSignInComplete={handleSignInComplete}
        />
      )}

      <MobileBottomNav
        currentView={currentView}
        onNavigate={handleNavigate}
        lang={lang}
      />
    </div>
  );
}
