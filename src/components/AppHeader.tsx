import React from 'react';
import { LOGO_URL } from '../data/catalog';
import { I18N } from '../data/i18n';
import { Lang, PageView, UserProfile } from '../types';
import { SafeImage } from './SafeImage';

interface AppHeaderProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  user: UserProfile;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentView,
  onNavigate,
  lang,
  onChangeLang,
  user,
}) => {
  const dict = I18N[lang];

  const navItems: { view: PageView; label: string }[] = [
    { view: 'dashboard', label: dict.navSummary },
    { view: 'order', label: dict.navOrder },
    { view: 'quotation', label: dict.navQuote },
    { view: 'signin', label: dict.navGmail },
  ];

  return (
    <>
      {/* Desktop / Tablet Top App Shell Header */}
      <header className="hidden md:block sticky top-0 z-30 w-full bg-light-primary text-light-on-primary border-b-4 border-brand-yellow no-print">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg py-3 flex flex-wrap items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-gutter-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded-md"
          >
            <SafeImage
              src={LOGO_URL}
              alt="โลโก้ไก่นำโชค"
              fallbackIcon="storefront"
              className="w-11 h-11 rounded-full object-cover border-2 border-brand-yellow bg-light-surface-container-lowest shrink-0"
            />
            <div>
              <h1 className="font-headline text-headline-sm text-light-on-primary whitespace-nowrap">
                {dict.companyName}
              </h1>
              <p className="font-body text-body-sm text-light-on-primary-container">
                {dict.appSubtitle}
              </p>
            </div>
          </button>

          <nav aria-label="เมนูหลัก" className="flex flex-wrap items-center gap-gutter-xs">
            {navItems.map((item) => {
              const isActive = currentView === item.view;
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onNavigate(item.view)}
                  className={`px-gutter-md py-1.5 rounded-md font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'text-light-on-primary hover:bg-light-primary-container'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm">
            {currentView === 'dashboard' && (
              <div className="hidden xl:flex items-center gap-gutter-sm px-gutter-md py-1.5 rounded-full bg-light-primary-container border border-brand-yellow">
                <span className="material-symbols-outlined text-body-md text-brand-yellow" aria-hidden="true">
                  cloud_sync
                </span>
                <span className="font-body text-body-sm text-light-on-primary max-w-[180px] truncate">
                  {user.email}
                </span>
                <span className="font-mono text-mono-sm px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
                  {user.projectId || 'cmii-project'}
                </span>
              </div>
            )}

            {/* Language Switcher */}
            <div
              className="flex items-center gap-1 p-1 rounded-md bg-light-primary-container border border-brand-yellow"
              role="group"
              aria-label="เปลี่ยนภาษา"
            >
              {(
                [
                  { code: 'th', label: 'ไทย' },
                  { code: 'en', label: 'EN' },
                  { code: 'my', label: 'မြန်မာ' },
                ] as { code: Lang; label: string }[]
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  className={`px-2 py-1 rounded-sm font-label text-label-sm whitespace-nowrap transition-colors ${
                    lang === item.code
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'text-light-on-primary hover:bg-light-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="md:hidden sticky top-0 z-30 w-full bg-light-primary text-light-on-primary border-b-4 border-brand-yellow px-gutter-md py-3 flex items-center justify-between gap-2 no-print">
        <button
          type="button"
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-gutter-sm min-w-0 text-left"
        >
          <SafeImage
            src={LOGO_URL}
            alt="ไก่นำโชค"
            fallbackIcon="storefront"
            className="w-9 h-9 rounded-full object-cover border-2 border-brand-yellow bg-light-surface-container-lowest shrink-0"
          />
          <div className="min-w-0">
            <p className="font-headline text-title-md text-light-on-primary truncate">
              {dict.companyShort}
            </p>
            <p className="font-mono text-mono-sm text-brand-yellow truncate">
              {user.projectId || 'cmii-project'}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1 p-0.5 rounded bg-light-primary-container border border-brand-yellow shrink-0">
          {(
            [
              { code: 'th', label: 'ไทย' },
              { code: 'en', label: 'EN' },
              { code: 'my', label: 'MY' },
            ] as { code: Lang; label: string }[]
          ).map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onChangeLang(item.code)}
              className={`px-1.5 py-0.5 rounded-sm font-label text-label-sm ${
                lang === item.code
                  ? 'bg-light-secondary-container text-light-on-secondary-container'
                  : 'text-light-on-primary'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>
    </>
  );
};

interface MobileBottomNavProps {
  currentView: PageView;
  onNavigate: (view: PageView) => void;
  lang: Lang;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentView,
  onNavigate,
  lang,
}) => {
  const dict = I18N[lang];
  const tabs: { view: PageView; icon: string; label: string }[] = [
    { view: 'dashboard', icon: 'dashboard', label: dict.navSummaryMobile },
    { view: 'order', icon: 'shopping_cart', label: dict.navOrderMobile },
    { view: 'quotation', icon: 'request_quote', label: dict.navQuoteMobile },
    { view: 'signin', icon: 'cloud_sync', label: dict.navGmailMobile },
  ];

  return (
    <nav
      aria-label="เมนูนำทางมือถือ"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest border-t border-light-outline-variant px-gutter-sm py-2 grid grid-cols-4 gap-1 no-print"
    >
      {tabs.map((tab) => {
        const active = currentView === tab.view;
        return (
          <button
            key={tab.view}
            type="button"
            onClick={() => onNavigate(tab.view)}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 rounded-md transition-colors ${
              active ? 'text-light-primary font-semibold' : 'text-light-on-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {tab.icon}
            </span>
            <span className="font-label text-label-sm whitespace-nowrap">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
