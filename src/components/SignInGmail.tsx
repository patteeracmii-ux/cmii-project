import React, { useState } from 'react';
import { LOGO_URL } from '../data/catalog';
import { I18N } from '../data/i18n';
import { FirebaseConfig, Lang, UserProfile } from '../types';
import { signInWithGoogleFirebase } from '../utils/firebaseClient';
import { SafeImage } from './SafeImage';

interface SignInGmailProps {
  lang: Lang;
  firebaseConfig: FirebaseConfig;
  onSaveFirebaseConfig: (cfg: FirebaseConfig) => void;
  onSignInComplete: (user: UserProfile) => void;
}

export const SignInGmail: React.FC<SignInGmailProps> = ({
  lang,
  firebaseConfig,
  onSaveFirebaseConfig,
  onSignInComplete,
}) => {
  const dict = I18N[lang];
  const [apiKey, setApiKey] = useState(firebaseConfig.apiKey || '');
  const [appId, setAppId] = useState(firebaseConfig.appId || '');
  const [status, setStatus] = useState<{ msg: string; isError: boolean } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSaveConfig = () => {
    const nextCfg: FirebaseConfig = {
      projectId: 'cmii-project',
      authDomain: 'cmii-project.firebaseapp.com',
      apiKey: apiKey.trim(),
      appId: appId.trim(),
    };
    onSaveFirebaseConfig(nextCfg);
    setStatus({
      msg: 'บันทึกค่าคอนฟิก Firebase (cmii-project) เรียบร้อยแล้ว',
      isError: false,
    });
  };

  const handleGoogleSignIn = async () => {
    const trimmedKey = apiKey.trim() || firebaseConfig.apiKey;
    if (!trimmedKey) {
      const demoUser: UserProfile = {
        name: 'นรินทร์ ยุรยาตร์สัมพันธ์',
        email: 'siamfeedandfood@gmail.com',
        mode: 'demo-gmail',
        projectId: 'cmii-project',
      };
      setStatus({
        msg: 'เข้าสู่ระบบด้วยบัญชี Gmail ตัวอย่างสำเร็จ (กรุณาใส่ API Key เพื่อซิงค์ Firebase จริง)',
        isError: false,
      });
      window.setTimeout(() => onSignInComplete(demoUser), 750);
      return;
    }

    try {
      setLoading(true);
      const user = await signInWithGoogleFirebase({
        projectId: 'cmii-project',
        authDomain: 'cmii-project.firebaseapp.com',
        apiKey: trimmedKey,
        appId: appId.trim() || firebaseConfig.appId,
      });
      setStatus({
        msg: `เข้าสู่ระบบ Gmail สำเร็จ: ${user.email}`,
        isError: false,
      });
      window.setTimeout(() => onSignInComplete(user), 600);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'กรุณาตรวจสอบ API Key';
      setStatus({
        msg: `ไม่สามารถเข้าสู่ระบบ Firebase ได้: ${msg}`,
        isError: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLocalContinue = () => {
    onSignInComplete({
      name: 'ผู้ดูแลบัญชี (ออฟไลน์)',
      email: 'local@siamfeed.co.th',
      mode: 'local',
      projectId: 'cmii-project',
    });
  };

  return (
    <div className="flex-1 flex flex-col justify-between bg-light-surface pb-16 md:pb-0">
      {/* Main Centered Auth Card */}
      <main className="flex-1 flex items-center justify-center px-gutter-md py-section">
        <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col items-center text-center gap-gutter-sm">
            <div className="w-20 h-20 rounded-full p-1 bg-light-secondary-container flex items-center justify-center">
              <SafeImage
                src={LOGO_URL}
                alt="ไก่นำโชค"
                fallbackIcon="storefront"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
              {dict.signInTitle}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {dict.signInDesc}{' '}
              <span className="font-mono text-mono-sm text-light-primary">
                cmii-project
              </span>
            </p>
          </div>

          {/* Status Alert Box */}
          {status && (
            <div
              className={`rounded-md p-gutter-md border text-body-sm ${
                status.isError
                  ? 'bg-light-error-container border-light-error text-light-on-error-container'
                  : 'bg-success-container border-success text-on-success-container'
              }`}
            >
              {status.msg}
            </div>
          )}

          {/* Google Sign-In & Local Continue Buttons */}
          <div className="flex flex-col gap-gutter-md">
            <button
              type="button"
              disabled={loading}
              onClick={handleGoogleSignIn}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary disabled:opacity-60"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#FFFFFF"
                  d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
                />
              </svg>
              <span>{loading ? 'กำลังเชื่อมต่อ...' : dict.signInGoogleBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleLocalContinue}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-brand-yellow transition-colors duration-150"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                smartphone
              </span>
              <span>{dict.signInLocalBtn}</span>
            </button>
          </div>

          {/* Firebase Project Config Accordion */}
          <details className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md">
            <summary className="cursor-pointer font-label text-label-md text-light-on-surface flex items-center justify-between list-none">
              <span className="flex items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                  settings
                </span>
                <span>{dict.fbSettingsTitle}</span>
              </span>
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant" aria-hidden="true">
                expand_more
              </span>
            </summary>
            <div className="mt-gutter-md flex flex-col gap-gutter-sm">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Project ID
                </span>
                <input
                  type="text"
                  value="cmii-project"
                  readOnly
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container px-gutter-md py-2 font-mono text-mono-sm text-light-on-surface-variant"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Firebase Web API Key
                </span>
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-mono text-mono-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface">
                  Firebase App ID
                </span>
                <input
                  type="text"
                  value={appId}
                  onChange={(e) => setAppId(e.target.value)}
                  placeholder="1:123456789:web:abcdef"
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-2 font-mono text-mono-sm text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>
              <button
                type="button"
                onClick={handleSaveConfig}
                className="mt-gutter-xs w-full py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-150"
              >
                {dict.fbSaveBtn}
              </button>
            </div>
          </details>

          <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-body-sm text-light-on-surface-variant">
            <span>{dict.safeStorageNote}</span>
            <span className="font-mono text-mono-sm text-light-primary">v1.0 • TH</span>
          </div>
        </div>
      </main>

      <footer className="w-full py-gutter-md px-gutter-md text-center text-body-sm text-light-on-surface-variant border-t border-light-outline-variant bg-light-surface-container-low">
        <p>
          {dict.companyName} • {dict.companyAddress}
        </p>
      </footer>
    </div>
  );
};
