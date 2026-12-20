# BST global — الكود البرمجي الكامل للمنصة

هذا الملف يحتوي على كامل الشيفرة المصدرية وإعدادات مشروع **BST global** (24 ملفاً نصياً).

## التشغيل محلياً

```bash
npm install
npm run dev
```

للبناء للإنتاج:

```bash
npm run build
```

## ملفات الصور المطلوبة (Binary Assets)

- `src/assets/images/bst_banner_globe_1797647280500.jpg`
- `src/assets/images/bst_banner_shield_1797647281898.jpg`
- `src/assets/images/bst_global_logo_1797646930057.jpg`
- `src/assets/images/bst_hero_backdrop_1797646931159.jpg`
- `src/assets/images/bst_support_avatar_1797646931193.jpg`

## فهرس الملفات

1. `package.json`
2. `tsconfig.json`
3. `vite.config.ts`
4. `index.html`
5. `metadata.json`
6. `.env.example`
7. `src/index.css`
8. `src/main.tsx`
9. `src/App.tsx`
10. `src/data/translations.ts`
11. `src/data/vipPackages.ts`
12. `src/data/dashboardData.ts`
13. `src/utils/referralStore.ts`
14. `src/components/BrandMark.tsx`
15. `src/components/AuthForm.tsx`
16. `src/components/LegalModal.tsx`
17. `src/components/SupportWidget.tsx`
18. `src/components/ChangePasswordModal.tsx`
19. `src/components/DashboardModal.tsx`
20. `src/components/DashboardView.tsx`
21. `src/components/QuantifyView.tsx`
22. `src/components/InviteView.tsx`
23. `src/components/DepositPage.tsx`
24. `src/components/RouletteView.tsx`

---

## File: `package.json`

```json
{
  "name": "react-example",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --port=3000 --host=0.0.0.0",
    "build": "vite build",
    "preview": "vite preview",
    "clean": "rm -rf dist server.js",
    "lint": "tsc --noEmit"
  },
  "dependencies": {
    "@google/genai": "^2.4.0",
    "@tailwindcss/vite": "^4.3.3",
    "@vitejs/plugin-react": "^6.1.1",
    "lucide-react": "^0.546.0",
    "react": "^19.0.1",
    "react-dom": "^19.0.1",
    "vite": "^8.3.0",
    "express": "^4.21.2",
    "dotenv": "^17.2.3"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "autoprefixer": "^10.4.21",
    "esbuild": "^0.25.0",
    "tailwindcss": "^4.3.3",
    "tsx": "^4.21.0",
    "typescript": "^7.0.2",
    "@types/express": "^4.17.21"
  }
}
```

## File: `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "types": ["vite/client"],
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  },
  "exclude": ["dist"]
}
```

## File: `vite.config.ts`

```ts
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
```

## File: `index.html`

```html
<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>BST global</title>
    <meta name="description" content="منصة BST global بتصميم فاخر باللونين الأسود والذهبي لتسجيل الدخول وإنشاء الحسابات وخدمة العملاء." />
    <meta property="og:title" content="BST global" />
    <meta property="og:description" content="منصة BST global بتصميم فاخر باللونين الأسود والذهبي لتسجيل الدخول وإنشاء الحسابات وخدمة العملاء." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Cinzel:wght@600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#08080A] text-[#F5F1E6] antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

```

## File: `metadata.json`

```json
{
  "name": "BST global",
  "description": "منصة BST global بتصميم فاخر باللونين الأسود والذهبي لتسجيل الدخول وإنشاء الحسابات وخدمة العملاء.",
  "requestFramePermissions": [],
  "majorCapabilities": ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]
}
```

## File: `.env.example`

```env
# GEMINI_API_KEY: Required for Gemini AI API calls.
# AI Studio automatically injects this at runtime from user secrets.
# Users configure this via the Secrets panel in the AI Studio UI.
GEMINI_API_KEY="MY_GEMINI_API_KEY"

# APP_URL: The URL where this applet is hosted.
# AI Studio automatically injects this at runtime with the Cloud Run service URL.
# Used for self-referential links, OAuth callbacks, and API endpoints.
APP_URL="MY_APP_URL"
```

## File: `src/index.css`

```css
@import "tailwindcss";

@theme {
  --color-obsidian: #08080a;
  --color-onyx: #111114;
  --color-charcoal: #18181d;
  --color-gold: #d4af37;
  --color-gold-light: #f0d788;
  --color-gold-deep: #9e7b22;
  --color-ivory: #f5f1e6;
  --color-ash: #9f9a8e;

  --font-display: "Cinzel", "Cairo", serif;
  --font-sans: "Cairo", system-ui, -apple-system, sans-serif;
}

@layer base {
  html {
    background-color: #08080a;
    color: #f5f1e6;
    font-family: var(--font-sans);
    scroll-behavior: smooth;
  }

  body {
    min-height: 100svh;
    background-color: #08080a;
    overflow-x: hidden;
  }

  button,
  a,
  input,
  select,
  textarea {
    font-family: inherit;
  }

  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0 1000px #0c0c10 inset;
    -webkit-text-fill-color: #f5f1e6;
    caret-color: #d4af37;
    transition: background-color 5000s ease-in-out 0s;
  }
}

.bst-gold-btn {
  background: linear-gradient(135deg, #f0d788 0%, #d4af37 48%, #a78226 100%);
  color: #0b0a07;
  transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1),
    filter 180ms cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.bst-gold-btn:hover:not(:disabled) {
  filter: brightness(1.06);
  box-shadow: 0 10px 30px -10px rgba(212, 175, 55, 0.45);
}

.bst-gold-btn:active:not(:disabled) {
  transform: scale(0.985);
}

.bst-gold-rim {
  background: linear-gradient(
    90deg,
    rgba(212, 175, 55, 0.08) 0%,
    rgba(240, 215, 136, 0.92) 50%,
    rgba(212, 175, 55, 0.08) 100%
  );
}

.bst-ambient-bg {
  background:
    radial-gradient(circle at 50% -10%, rgba(212, 175, 55, 0.14) 0%, rgba(212, 175, 55, 0.04) 34%, transparent 65%),
    radial-gradient(circle at 12% 85%, rgba(167, 130, 38, 0.08) 0%, transparent 45%),
    #08080a;
}

.bst-balance-card {
  background:
    radial-gradient(circle at 15% 18%, rgba(212, 175, 55, 0.24) 0%, rgba(212, 175, 55, 0.05) 38%, transparent 68%),
    linear-gradient(135deg, #1b170e 0%, #101013 55%, #0c0c0f 100%);
}

@keyframes bst-marquee-rtl {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

@keyframes bst-marquee-ltr {
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.bst-marquee-track-rtl {
  animation: bst-marquee-rtl 26s linear infinite;
}

.bst-marquee-track-ltr {
  animation: bst-marquee-ltr 26s linear infinite;
}

.bst-marquee:hover .bst-marquee-track-rtl,
.bst-marquee:hover .bst-marquee-track-ltr {
  animation-play-state: paused;
}

@media (prefers-reduced-motion: reduce) {
  .bst-marquee-track-rtl,
  .bst-marquee-track-ltr {
    animation: none;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## File: `src/main.tsx`

```tsx
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);
```

## File: `src/App.tsx`

```tsx
import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import { TRANSLATIONS, type AuthMode, type Lang } from './data/translations';
import { BrandMark } from './components/BrandMark';
import { AuthForm, type AuthSession } from './components/AuthForm';
import { SupportWidget } from './components/SupportWidget';
import { LegalModal } from './components/LegalModal';
import { DashboardView } from './components/DashboardView';
import {
  getAccountById,
  getActiveAccountId,
  getMsUntilNextMidnight,
  parseInviteCodeFromUrl,
  setActiveAccountId,
} from './utils/referralStore';

const HERO_BACKDROP_SRC = '/src/assets/images/bst_hero_backdrop_1797646931159.jpg';
const LANG_KEY = 'bst_global_lang';

function readStoredLang(): Lang {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function readStoredSession(): AuthSession | null {
  return getAccountById(getActiveAccountId());
}

export default function App() {
  const hasInviteParam = parseInviteCodeFromUrl().length > 0;
  const [lang, setLang] = useState<Lang>(readStoredLang);
  const [session, setSession] = useState<AuthSession | null>(() =>
    hasInviteParam ? null : readStoredSession(),
  );
  const [view, setView] = useState<'auth' | 'home'>(() =>
    !hasInviteParam && readStoredSession() ? 'home' : 'auth',
  );
  const [authMode, setAuthMode] = useState<AuthMode>('register');
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);
  const [supportOpen, setSupportOpen] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const activeId = session?.id;
    if (!activeId) return;

    let timerId: number | undefined;
    const refreshAndReschedule = () => {
      const updated = getAccountById(activeId);
      if (updated) {
        setSession(updated);
      }
      const delay = getMsUntilNextMidnight() + 250;
      timerId = window.setTimeout(refreshAndReschedule, delay);
    };

    const delay = getMsUntilNextMidnight() + 250;
    timerId = window.setTimeout(refreshAndReschedule, delay);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        const updated = getAccountById(activeId);
        if (updated) setSession(updated);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [session?.id]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleAuthenticated = (nextSession: AuthSession) => {
    setSession(nextSession);
    setActiveAccountId(nextSession.id);
    setView('home');
  };

  const handleSignOut = () => {
    setSession(null);
    setActiveAccountId(null);
    setAuthMode('login');
    setView('auth');
  };

  return (
    <div className="min-h-svh bg-[#08080A] text-[#F5F1E6]">
      {view === 'home' && session ? (
        <DashboardView
          lang={lang}
          session={session}
          onAccountUpdated={setSession}
          onToggleLang={handleToggleLang}
          onOpenSupport={() => setSupportOpen(true)}
          onOpenLegal={setLegalType}
          onSignOut={handleSignOut}
        />
      ) : (
        <div className="bst-ambient-bg relative flex min-h-svh flex-col px-4 pb-16 pt-4 sm:px-6 sm:py-6 lg:justify-center lg:py-8">
          {/* Top corner language switcher (matches reference placement) */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-end pb-3 lg:pb-4">
            <button
              type="button"
              onClick={handleToggleLang}
              aria-label={`${t.langSwitch} / ${t.langAlt}`}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#141418] px-4 text-sm font-semibold text-[#F0D788] ring-1 ring-[#D4AF37]/35 shadow-[0_8px_24px_-10px_rgba(0,0,0,0.8)] transition-colors hover:bg-[#1E1A11] hover:ring-[#D4AF37]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D788]"
            >
              <Globe className="h-[17px] w-[17px]" />
              <span>{t.langSwitch}</span>
            </button>
          </div>

          {/* Mobile stacked layout matching screenshots / Desktop 2-column luxury layout */}
          <main className="mx-auto grid w-full max-w-[440px] flex-1 items-center gap-8 lg:max-w-6xl lg:grid-cols-12 lg:items-stretch lg:gap-10">
            {/* Brand Showcase Column (Desktop only) */}
            <aside className="relative hidden overflow-hidden rounded-[32px] bg-[#101013] ring-1 ring-[#D4AF37]/20 lg:col-span-6 lg:flex lg:flex-col lg:justify-between">
              {!backdropFailed ? (
                <img
                  src={HERO_BACKDROP_SRC}
                  alt="BST global luxury obsidian and brushed gold background"
                  referrerPolicy="no-referrer"
                  onError={() => setBackdropFailed(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#1C170C] via-[#0B0A08] to-[#15120A]" />
              )}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#08080A]/95 via-[#08080A]/60 to-[#08080A]/45"
                aria-hidden="true"
              />

              <div className="relative z-10 p-10">
                <BrandMark size="md" orientation="inline" />
              </div>

              <div className="relative z-10 space-y-8 p-10">
                <div className="space-y-3">
                  <h2
                    className="max-w-lg text-balance text-3xl font-bold leading-snug text-[#F5F1E6] xl:text-[36px]"
                    style={
                      lang === 'en'
                        ? { fontFamily: 'var(--font-display)' }
                        : undefined
                    }
                  >
                    {t.showcaseTitle}
                  </h2>
                  <p className="max-w-md text-[15px] leading-7 text-[#C8C2B4]">
                    {t.showcaseDesc}
                  </p>
                </div>

                <div className="space-y-4 border-t border-[#D4AF37]/20 pt-6">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 text-xs font-bold tabular-nums text-[#E6C96D]">
                      01
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#F5F1E6]">
                        {t.pillarOneTitle}
                      </h3>
                      <p className="text-xs leading-6 text-[#A8A397]">
                        {t.pillarOneDesc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 text-xs font-bold tabular-nums text-[#E6C96D]">
                      02
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#F5F1E6]">
                        {t.pillarTwoTitle}
                      </h3>
                      <p className="text-xs leading-6 text-[#A8A397]">
                        {t.pillarTwoDesc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="mt-1 text-xs font-bold tabular-nums text-[#E6C96D]">
                      03
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#F5F1E6]">
                        {t.pillarThreeTitle}
                      </h3>
                      <p className="text-xs leading-6 text-[#A8A397]">
                        {t.pillarThreeDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Auth Column */}
            <section
              className={`flex flex-col justify-center lg:col-span-6 ${
                isRtl ? 'lg:pr-2' : 'lg:pl-2'
              }`}
            >
              {/* Centered Logo + Wordmark above card (matches screenshot structure on mobile & keeps luxury balance on desktop) */}
              <div className="mb-6 flex flex-col items-center justify-center lg:mb-5">
                <BrandMark size="md" orientation="stacked" />
              </div>

              <div className="mx-auto w-full max-w-[460px]">
                <AuthForm
                  lang={lang}
                  mode={authMode}
                  onModeChange={setAuthMode}
                  onOpenLegal={setLegalType}
                  onAuthenticated={handleAuthenticated}
                />
              </div>
            </section>
          </main>
        </div>
      )}

      {/* Floating Customer Service Concierge Widget */}
      <SupportWidget
        lang={lang}
        isOpen={supportOpen}
        onToggle={setSupportOpen}
      />

      {/* Legal Modals */}
      <LegalModal
        lang={lang}
        type={legalType}
        onClose={() => setLegalType(null)}
      />
    </div>
  );
}
```

## File: `src/data/translations.ts`

```ts
export type Lang = 'ar' | 'en';
export type AuthMode = 'register' | 'login';
export type AuthMethod = 'email' | 'phone';

export interface CountryCode {
  code: string;
  label: string;
  flag: string;
}

export const COUNTRY_CODES: CountryCode[] = [
  { code: '+966', label: 'SA', flag: '🇸🇦' },
  { code: '+971', label: 'AE', flag: '🇦🇪' },
  { code: '+213', label: 'DZ', flag: '🇩🇿' },
  { code: '+20', label: 'EG', flag: '🇪🇬' },
  { code: '+212', label: 'MA', flag: '🇲🇦' },
  { code: '+965', label: 'KW', flag: '🇰🇼' },
  { code: '+974', label: 'QA', flag: '🇶🇦' },
  { code: '+962', label: 'JO', flag: '🇯🇴' },
  { code: '+216', label: 'TN', flag: '🇹🇳' },
  { code: '+44', label: 'UK', flag: '🇬🇧' },
  { code: '+1', label: 'US', flag: '🇺🇸' },
];

export const TRANSLATIONS = {
  ar: {
    brand: 'BST global',
    langSwitch: 'عربي',
    langAlt: 'English',
    registerTitle: 'اشتراك',
    loginTitle: 'تسجيل الدخول',
    alreadyHaveAccount: 'هل لديك حساب بالفعل؟',
    noAccountYet: 'ليس لديك حساب؟',
    goToLogin: 'تسجيل الدخول',
    goToRegister: 'اشتراك',
    emailRegisterTab: 'البريد الإلكتروني',
    phoneRegisterTab: 'رقم الهاتف',
    emailLoginTab: 'البريد الإلكتروني',
    phoneLoginTab: 'رقم الهاتف',
    emailPlaceholder: 'بريد إلكتروني',
    phonePlaceholder: 'رقم الهاتف',
    passwordPlaceholder: 'كلمة المرور',
    securityPasswordPlaceholder: 'كلمة مرور الأمان',
    inviteCodePlaceholder: 'رمز الدعوة (اختياري)',
    agreePrefix: 'أوافق على',
    privacyPolicy: 'سياسة الخصوصية',
    andWord: 'و',
    termsOfUse: 'شروط الاستخدام',
    submitRegister: 'اشتراك',
    submitLogin: 'تسجيل الدخول',
    backHome: 'العودة إلى المنزل',
    showPassword: 'إظهار كلمة المرور',
    hidePassword: 'إخفاء كلمة المرور',
    showcaseTitle: 'حيث تلتقي الثقة بالفخامة العالمية',
    showcaseDesc:
      'بوابة BST global الموحدة لإدارة حسابك بمرونة عالية، مع حماية متقدمة ودعم فني متواصل على مدار الساعة.',
    pillarOneTitle: 'حماية مزدوجة للحساب',
    pillarOneDesc: 'تسجيل دخول موثوق بكلمة مرور رئيسية وكلمة مرور أمان مستقلة.',
    pillarTwoTitle: 'وصول عالمي فوري',
    pillarTwoDesc: 'تجربة سلسة باللغتين العربية والإنجليزية عبر الهاتف أو البريد.',
    pillarThreeTitle: 'خدمة عملاء مخصصة',
    pillarThreeDesc: 'فريق دعم مباشر لمرافقتك والإجابة عن جميع استفساراتك.',
    validationAgree: 'يرجى الموافقة على سياسة الخصوصية وشروط الاستخدام أولاً.',
    validationEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
    validationPhone: 'يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل).',
    validationPassword: 'يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.',
    validationSecurity: 'يجب أن تتكون كلمة مرور الأمان من 4 أحرف أو أرقام على الأقل.',
    successRegister: 'تم إنشاء حسابك بنجاح في BST global.',
    successLogin: 'أهلاً بعودتك إلى BST global.',
    supportLabel: 'خدمة العملاء',
    supportTitle: 'دعم BST global',
    supportSubtitle: 'تواصل مباشر مع فريق خدمة العملاء',
    supportWelcome:
      'مرحباً بك في BST global. كيف يمكننا مساعدتك اليوم؟ اختر سؤالاً سريعاً أو اكتب رسالتك.',
    supportPlaceholder: 'اكتب رسالتك هنا...',
    supportSend: 'إرسال',
    supportQuick: [
      'كيف أستعيد كلمة المرور؟',
      'ما فائدة كلمة مرور الأمان؟',
      'كيف أحصل على رمز دعوة؟',
    ],
    supportReplies: [
      'يمكنك استعادة كلمة المرور عبر خيار البريد الإلكتروني أو التواصل معنا مباشرة بتأكيد هويتك وسيتم إعادة تعيينها فوراً.',
      'تُستخدم كلمة مرور الأمان كطبقة حماية إضافية لتأكيد العمليات الحساسة داخل حسابك وتغيير البيانات الرئيسية.',
      'رمز الدعوة اختياري ويمكنك إتمام التسجيل بدونه، أو إدخال الرمز المرسل إليك من شريك معتمد.',
      'شكراً لتواصلك مع فريق BST global. تم تسجيل رسالتك وسيرد عليك أحد المختصين في أقرب وقت.',
    ],
    close: 'إغلاق',
    homeNavFeatures: 'المزايا',
    homeNavSecurity: 'الأمان',
    homeNavSupport: 'الدعم',
    homeSignIn: 'تسجيل الدخول',
    homeSignUp: 'إنشاء حساب',
    homeHeroHeading: 'بوابتك العالمية بتصميم يليق بطموحك',
    homeHeroSub:
      'تم تصميم واجهة BST global لتمنحك سرعة ووضوحاً وأناقة باللونين الأسود والذهبي الفاخر على جميع أجهزتك.',
    homeSignedInPrefix: 'الحساب المسجل حالياً:',
    homeSignOut: 'تسجيل الخروج',
    homeOpenAuth: 'الانتقال إلى صفحة الدخول',
    footerRights: 'جميع الحقوق محفوظة لـ BST global',
    privacyContent: [
      'تحترم منصة BST global خصوصيتك وتلتزم بحماية بياناتك الشخصية وفق أعلى معايير السرية والتشفير.',
      'تُستخدم بيانات البريد الإلكتروني أو رقم الهاتف فقط لأغراض إنشاء الحساب والتحقق منه وإرسال الإشعارات الضرورية.',
      'تُحفظ بيانات الجلسة محلياً داخل متصفحك دون مشاركتها مع أي طرف ثالث.',
    ],
    termsContent: [
      'باستخدامك لمنصة BST global فإنك توافق على الالتزام بشروط الاستخدام الموضحة في هذه الصفحة.',
      'يتحمل المستخدم مسؤولية الحفاظ على سرية كلمة المرور وكلمة مرور الأمان وعدم مشاركتهما مع الآخرين.',
      'يمكن تحديث هذه الشروط وتطوير خصائص المنصة تدريجياً بما يحسن من جودة الخدمة وتجربة المستخدم.',
    ],
    demoNote: '',
  },
  en: {
    brand: 'BST global',
    langSwitch: 'English',
    langAlt: 'عربي',
    registerTitle: 'Sign Up',
    loginTitle: 'Sign In',
    alreadyHaveAccount: 'Already have an account?',
    noAccountYet: "Don't have an account?",
    goToLogin: 'Sign In',
    goToRegister: 'Sign Up',
    emailRegisterTab: 'Email',
    phoneRegisterTab: 'Phone',
    emailLoginTab: 'Email',
    phoneLoginTab: 'Phone',
    emailPlaceholder: 'Email address',
    phonePlaceholder: 'Phone number',
    passwordPlaceholder: 'Password',
    securityPasswordPlaceholder: 'Security password',
    inviteCodePlaceholder: 'Invitation code (optional)',
    agreePrefix: 'I agree to the',
    privacyPolicy: 'Privacy Policy',
    andWord: 'and',
    termsOfUse: 'Terms of Use',
    submitRegister: 'Sign Up',
    submitLogin: 'Sign In',
    backHome: 'Back to Home',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    showcaseTitle: 'Where Trust Meets Global Prestige',
    showcaseDesc:
      'Your unified BST global gateway crafted for effortless account access, layered security, and dedicated concierge assistance.',
    pillarOneTitle: 'Dual-Layer Account Protection',
    pillarOneDesc: 'Reliable access secured by both your login password and an independent security password.',
    pillarTwoTitle: 'Seamless Bilingual Access',
    pillarTwoDesc: 'Instant switching between Arabic and English across email and phone sign-in.',
    pillarThreeTitle: 'Dedicated Concierge Support',
    pillarThreeDesc: 'Direct customer service ready to guide you through every step.',
    validationAgree: 'Please agree to the Privacy Policy and Terms of Use first.',
    validationEmail: 'Please enter a valid email address.',
    validationPhone: 'Please enter a valid phone number (at least 7 digits).',
    validationPassword: 'Password must be at least 6 characters long.',
    validationSecurity: 'Security password must be at least 4 characters long.',
    successRegister: 'Your BST global account has been created.',
    successLogin: 'Welcome back to BST global.',
    supportLabel: 'Support',
    supportTitle: 'BST global Concierge',
    supportSubtitle: 'Direct assistance from our support desk',
    supportWelcome:
      'Welcome to BST global. How can we assist you today? Pick a quick topic or send us a message.',
    supportPlaceholder: 'Write your message...',
    supportSend: 'Send',
    supportQuick: [
      'How do I reset my password?',
      'What is the security password?',
      'How do I get an invite code?',
    ],
    supportReplies: [
      'You can reset your password through your verified email or contact our concierge desk to verify your identity.',
      'Your security password adds an extra confirmation layer for sensitive account updates and transactions.',
      'The invitation code is optional — you may sign up without one, or enter the code shared by a partner.',
      'Thank you for contacting BST global. Your message has been received and a specialist will follow up shortly.',
    ],
    close: 'Close',
    homeNavFeatures: 'Highlights',
    homeNavSecurity: 'Security',
    homeNavSupport: 'Support',
    homeSignIn: 'Sign In',
    homeSignUp: 'Sign Up',
    homeHeroHeading: 'A Global Gateway Crafted in Obsidian & Gold',
    homeHeroSub:
      'BST global delivers clarity, speed, and refined luxury across every device, starting from your very first sign-in.',
    homeSignedInPrefix: 'Signed in as:',
    homeSignOut: 'Sign Out',
    homeOpenAuth: 'Go to Sign In',
    footerRights: 'All rights reserved · BST global',
    privacyContent: [
      'BST global respects your privacy and is committed to protecting your personal information with strict confidentiality.',
      'Your email address or phone number is used solely for account access, verification, and essential notifications.',
      'Your session data is stored locally in your browser without sharing it with third parties.',
    ],
    termsContent: [
      'By accessing BST global, you agree to comply with the terms outlined on this page.',
      'Users are responsible for keeping both their login password and security password confidential.',
      'These terms may evolve as new platform modules and services are introduced.',
    ],
    demoNote: '',
  },
} as const;
```

## File: `src/data/vipPackages.ts`

```ts
export interface VipPackage {
  level: number; // 1..7
  code: string; // 'VIP1'..'VIP7'
  price: number; // in Dirhams (MAD / درهم)
  dailyRatePercent: number; // 10
  durationDays: number; // 30
  dailyProfit: number; // price * 0.10
  totalProfit: number; // dailyProfit * 30
}

export const VIP_DURATION_DAYS = 30;
export const VIP_DAILY_RATE_PERCENT = 10;

export const VIP_PACKAGES: VipPackage[] = [
  {
    level: 1,
    code: 'VIP1',
    price: 100,
    dailyRatePercent: VIP_DAILY_RATE_PERCENT,
    durationDays: VIP_DURATION_DAYS,
    dailyProfit: 10,
    totalProfit: 300,
  },
  {
    level: 2,
    code: 'VIP2',
    price: 250,
    dailyRatePercent: VIP_DAILY_RATE_PERCENT,
    durationDays: VIP_DURATION_DAYS,
    dailyProfit: 25,
    totalProfit: 750,
  },
  {
    level: 3,
    code: 'VIP3',
    price: 400,
    dailyRatePercent: VIP_DAILY_RATE_PERCENT,
    durationDays: VIP_DURATION_DAYS,
    dailyProfit: 40,
    totalProfit: 1200,
  },
  {
    level: 4,
    code: 'VIP4',
    price: 750,
    dailyRatePercent: VIP_DAILY_RATE_PERCENT,
    durationDays: VIP_DURATION_DAYS,
    dailyProfit: 75,
    totalProfit: 2250,
  },
  {
    level: 5,
    code: 'VIP5',
    price: 1000,
    dailyRatePercent: VIP_DAILY_RATE_PERCENT,
    durationDays: VIP_DURATION_DAYS,
    dailyProfit: 100,
    totalProfit: 3000,
  },
  {
    level: 6,
    code: 'VIP6',
    price: 1500,
    dailyRatePercent: VIP_DAILY_RATE_PERCENT,
    durationDays: VIP_DURATION_DAYS,
    dailyProfit: 150,
    totalProfit: 4500,
  },
  {
    level: 7,
    code: 'VIP7',
    price: 2000,
    dailyRatePercent: VIP_DAILY_RATE_PERCENT,
    durationDays: VIP_DURATION_DAYS,
    dailyProfit: 200,
    totalProfit: 6000,
  },
  {
    level: 8,
    code: 'VIP8',
    price: 3000,
    dailyRatePercent: VIP_DAILY_RATE_PERCENT,
    durationDays: VIP_DURATION_DAYS,
    dailyProfit: 300,
    totalProfit: 9000,
  },
];

export function formatCurrency(amount: number, lang: 'ar' | 'en'): string {
  const formatted = amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return lang === 'ar' ? `${formatted} د.م.` : `${formatted} MAD`;
}
```

## File: `src/data/dashboardData.ts`

```ts
import type { Lang } from './translations';

export type DashboardTab = 'home' | 'quantify' | 'invite' | 'me';

export type ModalKind =
  | null
  | 'deposit'
  | 'withdraw'
  | 'agents'
  | 'team'
  | 'vip'
  | 'activity'
  | 'notifications'
  | 'app';

export interface WithdrawalSampleItem {
  id: string;
  initial: string;
  account: string;
  vipCode: string;
  payoutType: 'daily' | 'total30';
  amount: string;
  currency: string;
}

export const SAMPLE_WITHDRAWALS: WithdrawalSampleItem[] = [
  {
    id: 'w-vip8-total',
    initial: 'M',
    account: 'm***alharbi@gmail.com',
    vipCode: 'VIP8',
    payoutType: 'total30',
    amount: '+9,000.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip6-total',
    initial: 'Y',
    account: 'y***bennani@gmail.com',
    vipCode: 'VIP6',
    payoutType: 'total30',
    amount: '+4,500.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip5-total',
    initial: '+',
    account: '+212****48',
    vipCode: 'VIP5',
    payoutType: 'total30',
    amount: '+3,000.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip4-total',
    initial: 'F',
    account: 'f***alaoui@gmail.com',
    vipCode: 'VIP4',
    payoutType: 'total30',
    amount: '+2,250.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip3-total',
    initial: 'S',
    account: 's***idrissi@icloud.com',
    vipCode: 'VIP3',
    payoutType: 'total30',
    amount: '+1,200.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip2-total',
    initial: 'A',
    account: 'a***tazii@yahoo.com',
    vipCode: 'VIP2',
    payoutType: 'total30',
    amount: '+750.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip1-total',
    initial: 'K',
    account: 'k***amrani@gmail.com',
    vipCode: 'VIP1',
    payoutType: 'total30',
    amount: '+300.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip7-daily',
    initial: 'N',
    account: '+212****91',
    vipCode: 'VIP7',
    payoutType: 'daily',
    amount: '+200.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip5-daily',
    initial: 'R',
    account: 'r***mansouri@gmail.com',
    vipCode: 'VIP5',
    payoutType: 'daily',
    amount: '+100.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip4-daily',
    initial: 'Z',
    account: '+212****63',
    vipCode: 'VIP4',
    payoutType: 'daily',
    amount: '+75.00',
    currency: 'MAD',
  },
  {
    id: 'w-vip3-daily',
    initial: 'H',
    account: '+212****17',
    vipCode: 'VIP3',
    payoutType: 'daily',
    amount: '+40.00',
    currency: 'MAD',
  },
];

export const BANNER_IMAGES = {
  shield: '/src/assets/images/bst_banner_shield_1797647281898.jpg',
  globe: '/src/assets/images/bst_banner_globe_1797647280500.jpg',
  waves: '/src/assets/images/bst_hero_backdrop_1797646931159.jpg',
};

export interface BannerSlide {
  image: string;
  kicker: string;
  title: string;
  subtitle: string;
  chips: string[];
}

export const DASHBOARD_COPY: Record<
  Lang,
  {
    appButton: string;
    noticeLabel: string;
    noticeText: string;
    banners: BannerSlide[];
    actions: {
      deposit: string;
      withdraw: string;
      agents: string;
      team: string;
    };
    accountLabel: string;
    vipTier: string;
    servicesHeading: string;
    activityTitle: string;
    activityDesc: string;
    inviteTitle: string;
    inviteDesc: string;
    withdrawalHeading: string;
    previewBadge: string;
    completedLabel: string;
    withdrawTypeLabel: string;
    tabs: {
      home: string;
      quantify: string;
      invite: string;
      me: string;
    };
    quantifyTitle: string;
    quantifySub: string;
    quantifyNote: string;
    vipLevels: {
      level: string;
      requirement: string;
      dailyOps: string;
      benefit: string;
    }[];
    inviteHeading: string;
    inviteSub: string;
    inviteCodeLabel: string;
    inviteLinkLabel: string;
    copyButton: string;
    copiedLabel: string;
    teamSummary: { label: string; value: string }[];
    profileTitle: string;
    profileSupport: string;
    profileSecurity: string;
    profileSecuritySub: string;
    profilePrivacy: string;
    profileTerms: string;
    profileLang: string;
    profileSignOut: string;
    previewModeNote: string;
    modals: Record<Exclude<ModalKind, null>, { title: string; body: string[]; actionLabel?: string }>;
  }
> = {
  ar: {
    appButton: 'App',
    noticeLabel: 'ملاحظة',
    noticeText:
      'مرحباً بك في منصة BST global — واجهة استثمار وإدارة حسابات عالمية بتصميم أسود وذهبي فاخر مع حماية متعددة الطبقات ودعم متواصل.',
    banners: [
      {
        image: BANNER_IMAGES.shield,
        kicker: 'BST global',
        title: 'حماية متقدمة وخدمة احترافية',
        subtitle: 'بنية حسابات آمنة وموثوقة بمعايير عالمية',
        chips: ['إدارة المخاطر', 'دعم 24/7', 'نمو الفريق'],
      },
      {
        image: BANNER_IMAGES.globe,
        kicker: 'BST global',
        title: 'وصول عالمي موحّد في مكان واحد',
        subtitle: 'تابع حسابك وفريقك ومستويات العضوية بوضوح تام',
        chips: ['تحديثات فورية', 'ثنائية اللغة', 'تجربة سلسة'],
      },
      {
        image: BANNER_IMAGES.waves,
        kicker: 'BST global',
        title: 'عضوية مصممة للفخامة والوضوح',
        subtitle: 'واجهة سوداء وذهبية عالية التباين للهاتف والكمبيوتر',
        chips: ['عضوية VIP', 'تقارير منظمة', 'أمان مزدوج'],
      },
    ],
    actions: {
      deposit: 'إيداع',
      withdraw: 'سحب',
      agents: 'برنامج الوكلاء',
      team: 'فريق',
    },
    accountLabel: 'حساب · VIP0',
    vipTier: 'VIP0',
    servicesHeading: 'خدمات التطبيقات',
    activityTitle: 'نشاط',
    activityDesc: 'اطلع على أحدث الفعاليات والمزايا',
    inviteTitle: 'ادعُ الأصدقاء',
    inviteDesc: 'شارك الدعوة وادعُ أصدقاءك للانضمام',
    withdrawalHeading: 'سجل الانسحاب',
    previewBadge: '',
    completedLabel: 'مكتمل',
    withdrawTypeLabel: 'سحب',
    tabs: {
      home: 'بيت',
      quantify: 'تحديد الكمية',
      invite: 'ادعُ الأصدقاء',
      me: 'أنا',
    },
    quantifyTitle: 'مستويات التحديد الكمي',
    quantifySub: 'استعرض باقات العضوية والمزايا المتاحة داخل BST global.',
    quantifyNote: 'تُحدَّث الأرقام والباقات وفق الخطة المعتمدة داخل المنصة.',
    vipLevels: [
      {
        level: 'VIP0',
        requirement: '0.00 د.م.',
        dailyOps: 'وصول أساسي',
        benefit: 'وصول كامل إلى الواجهة الأساسية والدعم',
      },
      {
        level: 'VIP1',
        requirement: '100 د.م.',
        dailyOps: 'مستوى أول',
        benefit: 'تخصيص خطة المتابعة ومزايا الفريق',
      },
      {
        level: 'VIP2',
        requirement: '250 د.م.',
        dailyOps: 'مستوى متقدم',
        benefit: 'تقارير موسعة وأولوية في الدعم الفني',
      },
      {
        level: 'VIP3',
        requirement: '400 د.م.',
        dailyOps: 'مستوى النخبة',
        benefit: 'مدير حساب مخصص ومزايا برنامج الوكلاء',
      },
    ],
    inviteHeading: 'ادعُ أصدقاءك إلى BST global',
    inviteSub: 'شارك رمز الدعوة أو الرابط الخاص بك لمتابعة أعضاء فريقك من مكان واحد.',
    inviteCodeLabel: 'رمز الدعوة الخاص بك',
    inviteLinkLabel: 'رابط الدعوة',
    copyButton: 'نسخ',
    copiedLabel: 'تم النسخ',
    teamSummary: [
      { label: 'أعضاء الفريق', value: '0' },
      { label: 'النشطون اليوم', value: '0' },
      { label: 'مكافآت الدعوة', value: '0.00 د.م.' },
    ],
    profileTitle: 'حسابي',
    profileSupport: 'التواصل مع خدمة العملاء',
    profileSecurity: 'الأمان وكلمة المرور',
    profileSecuritySub: 'كلمة مرور رئيسية وكلمة مرور أمان مستقلة',
    profilePrivacy: 'سياسة الخصوصية',
    profileTerms: 'شروط الاستخدام',
    profileLang: 'تغيير اللغة',
    profileSignOut: 'تسجيل الخروج',
    previewModeNote: '',
    modals: {
      deposit: {
        title: 'الإيداع وشحن الحساب',
        body: [
          'اشحن رصيد حسابك بالدرهم المغربي (د.م.) لتفعيل باقات VIP1 إلى VIP8 أو لتجديد الباقة بعد انتهاء مدة الـ 30 يوماً.',
        ],
      },
      withdraw: {
        title: 'السحب',
        body: [
          'تتطلب عمليات السحب الحقيقية التحقق من كلمة مرور الأمان وربط عنوان محفظة موثق.',
          'هذه النافذة جاهزة للربط مع خادم حقيقي لاحقاً.',
        ],
      },
      agents: {
        title: 'برنامج الوكلاء',
        body: [
          'يتيح برنامج الوكلاء للشركاء المعتمدين متابعة نمو الشبكة والمستويات ومكافآت الإحالة (15%: 12% + 2% + 1%).',
          'يمكن تخصيص نسب العمولة وشروط الترقية حسب خطة عمل منصتك.',
        ],
      },
      team: {
        title: 'فريقي',
        body: [
          'استخدم تبويب «ادعُ الأصدقاء» لنسخ رمز الدعوة الخاص بك وعرض أعضاء فريقك.',
        ],
      },
      vip: {
        title: 'مستويات العضوية VIP',
        body: [
          'تبدأ الباقات من VIP1 (100 د.م.) حتى VIP8 (3,000 د.م.) بالدرهم المغربي لمدة 30 يوماً وبمعدل عائد يومي 10%.',
          'بعد انتهاء الـ 30 يوماً تُغلق الباقة تلقائياً ويلزم إعادة شحن الحساب للتجديد.',
        ],
      },
      activity: {
        title: 'أحدث الأنشطة والمزايا',
        body: [
          'تم إطلاق النسخة الأولية من واجهة BST global باللونين الأسود والذهبي.',
          'يدعم التطبيق الوضعين العربي والإنجليزي مع تصفح متجاوب للجوال وسطح المكتب.',
        ],
      },
      notifications: {
        title: 'الإشعارات',
        body: [
          'أهلاً بك في BST global! تم تسجيل دخولك بنجاح.',
          'لا توجد إشعارات مالية جديدة حالياً.',
        ],
      },
      app: {
        title: 'تطبيق BST global',
        body: [
          'يمكنك إضافة هذه الصفحة إلى الشاشة الرئيسية في هاتفك للوصول السريع مثل التطبيق.',
          'من المتصفح اختر «مشاركة» ثم «إضافة إلى الشاشة الرئيسية».',
        ],
      },
    },
  },
  en: {
    appButton: 'App',
    noticeLabel: 'Notice',
    noticeText:
      'Welcome to BST global — a luxury obsidian-and-gold account gateway designed for clarity, multi-layer protection, and dedicated support.',
    banners: [
      {
        image: BANNER_IMAGES.shield,
        kicker: 'BST global',
        title: 'Security & Professional Service',
        subtitle: 'Structured account access built for global reliability',
        chips: ['Risk Control', '24/7 Support', 'Team Growth'],
      },
      {
        image: BANNER_IMAGES.globe,
        kicker: 'BST global',
        title: 'Unified Global Access',
        subtitle: 'Monitor your account, VIP tier, and team in one place',
        chips: ['Clear Overview', 'Bilingual UI', 'Mobile Ready'],
      },
      {
        image: BANNER_IMAGES.waves,
        kicker: 'BST global',
        title: 'Crafted in Obsidian & Gold',
        subtitle: 'High-contrast luxury experience across phone and desktop',
        chips: ['VIP Tiers', 'Clean Logs', 'Dual Security'],
      },
    ],
    actions: {
      deposit: 'Deposit',
      withdraw: 'Withdraw',
      agents: 'Agent Program',
      team: 'Team',
    },
    accountLabel: 'Account · VIP0',
    vipTier: 'VIP0',
    servicesHeading: 'App Services',
    activityTitle: 'Activity',
    activityDesc: 'Explore the latest updates and perks',
    inviteTitle: 'Invite Friends',
    inviteDesc: 'Share your invite code and grow your team',
    withdrawalHeading: 'Withdrawal Log',
    previewBadge: '',
    completedLabel: 'Completed',
    withdrawTypeLabel: 'Withdraw',
    tabs: {
      home: 'Home',
      quantify: 'Quantify',
      invite: 'Invite',
      me: 'Me',
    },
    quantifyTitle: 'Membership & Quantify Tiers',
    quantifySub: 'Explore the available membership levels inside BST global.',
    quantifyNote: 'Package tiers and figures reflect the active BST global plan.',
    vipLevels: [
      {
        level: 'VIP0',
        requirement: '0.00 MAD',
        dailyOps: 'Starter Access',
        benefit: 'Full access to core interface and concierge desk',
      },
      {
        level: 'VIP1',
        requirement: '100 MAD',
        dailyOps: 'Level 1',
        benefit: 'Enhanced tracking plan and team tools',
      },
      {
        level: 'VIP2',
        requirement: '250 MAD',
        dailyOps: 'Advanced',
        benefit: 'Expanded reports and priority assistance',
      },
      {
        level: 'VIP3',
        requirement: '400 MAD',
        dailyOps: 'Executive',
        benefit: 'Dedicated account lead and agent perks',
      },
    ],
    inviteHeading: 'Invite Friends to BST global',
    inviteSub: 'Share your referral code or link to keep track of invited members.',
    inviteCodeLabel: 'Your Invitation Code',
    inviteLinkLabel: 'Invitation Link',
    copyButton: 'Copy',
    copiedLabel: 'Copied',
    teamSummary: [
      { label: 'Team Members', value: '0' },
      { label: 'Active Today', value: '0' },
      { label: 'Referral Rewards', value: '0.00 MAD' },
    ],
    profileTitle: 'My Account',
    profileSupport: 'Contact Customer Support',
    profileSecurity: 'Security & Passwords',
    profileSecuritySub: 'Login password & independent security PIN',
    profilePrivacy: 'Privacy Policy',
    profileTerms: 'Terms of Use',
    profileLang: 'Switch Language',
    profileSignOut: 'Sign Out',
    previewModeNote: '',
    modals: {
      deposit: {
        title: 'Deposit & Recharge',
        body: [
          'Recharge your account balance in Moroccan Dirham (MAD) to activate VIP1–VIP8 packages or renew after the 30-day term expires.',
        ],
      },
      withdraw: {
        title: 'Withdraw',
        body: [
          'Live withdrawals require security password verification and a bound wallet address.',
          'This drawer is ready for server-side integration.',
        ],
      },
      agents: {
        title: 'Agent Program',
        body: [
          'The Agent Program tracks network growth and 3-tier referral rewards totaling 15% (12% + 2% + 1%).',
          'Commission rules can be tailored to your platform model.',
        ],
      },
      team: {
        title: 'My Team',
        body: [
          'Open the Invite tab to copy your referral code and inspect your team members.',
        ],
      },
      vip: {
        title: 'VIP Membership Tiers',
        body: [
          'Packages range from VIP1 (100 MAD) to VIP8 (3,000 MAD) in Moroccan Dirham for 30 days at a 10% daily rate.',
          'After 30 days, the package expires automatically and requires recharging to renew.',
        ],
      },
      activity: {
        title: 'Latest Activity & Perks',
        body: [
          'The initial BST global obsidian-and-gold interface is live.',
          'Full Arabic RTL and English LTR layouts are supported across devices.',
        ],
      },
      notifications: {
        title: 'Notifications',
        body: [
          'Welcome to BST global! Your session is active.',
          'There are no new account alerts right now.',
        ],
      },
      app: {
        title: 'BST global App',
        body: [
          'Pin this page to your mobile home screen for instant app-like access.',
          'In your browser menu, select Share → Add to Home Screen.',
        ],
      },
    },
  },
};
```

## File: `src/utils/referralStore.ts`

```ts
import type { AuthMethod } from '../data/translations';
import { VIP_PACKAGES } from '../data/vipPackages';

export const COMMISSION_RATES = {
  1: 0.12, // L1: 12%
  2: 0.02, // L2: 2%
  3: 0.01, // L3: 1%
} as const;

export const TOTAL_COMMISSION_PERCENT = 15;

export interface ActivePackage {
  level: number; // 1..7
  code: string;
  price: number;
  dailyProfit: number;
  dailyRatePercent: number;
  durationDays: number;
  daysClaimed: number;
  totalEarnedFromPackage: number;
  startedAt: string;
  expiresAt: string;
  lastClaimedAt: string | null;
  lastCreditedDateKey?: string | null;
  status: 'active' | 'expired';
}

export interface RouletteSpinRecord {
  id: string;
  prize: 1 | 5;
  createdAt: string;
}

export interface AccountRecord {
  id: string;
  identifier: string;
  method: AuthMethod;
  passwordDigest: string;
  inviteCode: string;
  referredByCode: string | null;
  balance: number;
  totalDeposited: number;
  totalCommission: number;
  vipLevel: number; // 0..8
  activePackage: ActivePackage | null;
  rouletteSpins: number;
  lastFridayGrantKey: string | null;
  lastRoulettePrize: number | null;
  rouletteHistory: RouletteSpinRecord[];
  createdAt: string;
}

export interface RewardRecord {
  id: string;
  recipientCode: string;
  sourceIdentifier: string;
  sourceCode: string;
  level: 1 | 2 | 3;
  depositAmount: number;
  ratePercent: number;
  rewardAmount: number;
  createdAt: string;
}

export interface TeamStats {
  l1: AccountRecord[];
  l2: AccountRecord[];
  l3: AccountRecord[];
  totalMembers: number;
  rewards: RewardRecord[];
}

const ACCOUNTS_KEY = 'bst_global_accounts_v1';
const REWARDS_KEY = 'bst_global_rewards_v1';
const ACTIVE_ACCOUNT_ID_KEY = 'bst_global_active_account_id';

function simpleDigest(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

function normalizeIdentifier(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, '');
}

function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function dateKeyToUtcDay(dateKey: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (!match) return null;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

function getLocalCalendarDaysDiff(fromKey: string, toKey: string): number {
  const fromDay = dateKeyToUtcDay(fromKey);
  const toDay = dateKeyToUtcDay(toKey);
  if (fromDay === null || toDay === null) return 0;
  return toDay - fromDay;
}

export function getMsUntilNextMidnight(now: Date = new Date()): number {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    0,
  );
  return Math.max(0, nextMidnight.getTime() - now.getTime());
}

function hydrateAccount(raw: AccountRecord): {
  account: AccountRecord;
  changed: boolean;
} {
  let changed = false;
  const now = new Date();
  const todayKey = getLocalDateKey(now);

  let nextBalance = raw.balance;
  let hydratedPkg: ActivePackage | null = raw.activePackage ?? null;

  if (hydratedPkg && hydratedPkg.status === 'active') {
    if (hydratedPkg.daysClaimed >= hydratedPkg.durationDays) {
      hydratedPkg = { ...hydratedPkg, status: 'expired' };
      changed = true;
    } else {
      const remainingDays = Math.max(
        0,
        hydratedPkg.durationDays - hydratedPkg.daysClaimed,
      );
      const isLegacyUnclaimed =
        hydratedPkg.daysClaimed === 0 && !hydratedPkg.lastClaimedAt;

      const anchorDate = new Date(
        hydratedPkg.lastClaimedAt ?? hydratedPkg.startedAt,
      );
      const lastDateKey =
        hydratedPkg.lastCreditedDateKey ?? getLocalDateKey(anchorDate);
      const elapsedDays = Math.max(
        0,
        getLocalCalendarDaysDiff(lastDateKey, todayKey),
      );

      const daysDue = isLegacyUnclaimed
        ? Math.min(remainingDays, elapsedDays + 1)
        : Math.min(remainingDays, elapsedDays);

      if (daysDue > 0) {
        const earned = Math.round(hydratedPkg.dailyProfit * daysDue * 100) / 100;
        const nextDaysClaimed = hydratedPkg.daysClaimed + daysDue;
        const expiredNow = nextDaysClaimed >= hydratedPkg.durationDays;

        nextBalance = Math.round((nextBalance + earned) * 100) / 100;
        hydratedPkg = {
          ...hydratedPkg,
          daysClaimed: nextDaysClaimed,
          totalEarnedFromPackage:
            Math.round((hydratedPkg.totalEarnedFromPackage + earned) * 100) / 100,
          lastClaimedAt: now.toISOString(),
          lastCreditedDateKey: todayKey,
          status: expiredNow ? 'expired' : 'active',
        };
        changed = true;
      } else if (now.getTime() >= new Date(hydratedPkg.expiresAt).getTime()) {
        hydratedPkg = { ...hydratedPkg, status: 'expired' };
        changed = true;
      }
    }
  }

  const nextVipLevel = hydratedPkg?.status === 'active' ? hydratedPkg.level : 0;
  if (nextVipLevel !== raw.vipLevel) {
    changed = true;
  }

  // Initialize roulette fields smoothly for older saved accounts
  let spins =
    typeof raw.rouletteSpins === 'number' && Number.isFinite(raw.rouletteSpins)
      ? raw.rouletteSpins
      : 1;
  if (typeof raw.rouletteSpins !== 'number') changed = true;

  let fridayKey = raw.lastFridayGrantKey ?? null;
  const isFriday = now.getDay() === 5;
  const createdKey = raw.createdAt ? getLocalDateKey(new Date(raw.createdAt)) : '';

  // Grant +1 automatic spin every Friday (skip double-grant on registration day itself)
  if (isFriday && fridayKey !== todayKey && createdKey !== todayKey) {
    spins += 1;
    fridayKey = todayKey;
    changed = true;
  }

  const account: AccountRecord = {
    ...raw,
    balance: nextBalance,
    vipLevel: nextVipLevel,
    activePackage: hydratedPkg,
    rouletteSpins: spins,
    lastFridayGrantKey: fridayKey,
    lastRoulettePrize:
      typeof raw.lastRoulettePrize === 'number' ? raw.lastRoulettePrize : null,
    rouletteHistory: Array.isArray(raw.rouletteHistory)
      ? raw.rouletteHistory
      : [],
  };

  return { account, changed };
}

export function loadAccounts(): AccountRecord[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    let anyChanged = false;
    const hydrated = (parsed as AccountRecord[]).map((item) => {
      const res = hydrateAccount(item);
      if (res.changed) anyChanged = true;
      return res.account;
    });
    if (anyChanged) {
      saveAccounts(hydrated);
    }
    return hydrated;
  } catch {
    return [];
  }
}

function saveAccounts(accounts: AccountRecord[]): void {
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadRewards(): RewardRecord[] {
  try {
    const raw = window.localStorage.getItem(REWARDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RewardRecord[]) : [];
  } catch {
    return [];
  }
}

function saveRewards(rewards: RewardRecord[]): void {
  try {
    window.localStorage.setItem(REWARDS_KEY, JSON.stringify(rewards));
  } catch {
    // Ignore storage quota errors
  }
}

export function getActiveAccountId(): string | null {
  try {
    return window.localStorage.getItem(ACTIVE_ACCOUNT_ID_KEY);
  } catch {
    return null;
  }
}

export function setActiveAccountId(id: string | null): void {
  try {
    if (id) {
      window.localStorage.setItem(ACTIVE_ACCOUNT_ID_KEY, id);
    } else {
      window.localStorage.removeItem(ACTIVE_ACCOUNT_ID_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getAccountById(id: string | null): AccountRecord | null {
  if (!id) return null;
  return loadAccounts().find((acc) => acc.id === id) ?? null;
}

function generateUniqueInviteCode(existing: AccountRecord[]): string {
  const taken = new Set(existing.map((a) => a.inviteCode));
  for (let i = 0; i < 100; i += 1) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    if (!taken.has(code)) return code;
  }
  return String(Date.now()).slice(-6);
}

export function parseInviteCodeFromUrl(): string {
  try {
    const searchParams = new URLSearchParams(window.location.search);
    const fromSearch = searchParams.get('invite') || searchParams.get('ref');
    if (fromSearch) return fromSearch.trim();

    const hash = window.location.hash;
    const queryIdx = hash.indexOf('?');
    if (queryIdx !== -1) {
      const hashParams = new URLSearchParams(hash.slice(queryIdx + 1));
      const fromHash = hashParams.get('invite') || hashParams.get('ref');
      if (fromHash) return fromHash.trim();
    }
  } catch {
    // Ignore URL parse errors
  }
  return '';
}

export function buildInviteUrl(inviteCode: string): string {
  try {
    return `${window.location.origin}/#/register?invite=${encodeURIComponent(inviteCode)}`;
  } catch {
    return `https://bstglobal.app/#/register?invite=${encodeURIComponent(inviteCode)}`;
  }
}

export function maskIdentifier(identifier: string): string {
  if (identifier.includes('@')) {
    const [local, domain] = identifier.split('@');
    if (local.length <= 2) return `${local[0] ?? '*'}***@${domain}`;
    return `${local[0]}***${local.slice(-2)}@${domain}`;
  }
  const compact = identifier.replace(/\s+/g, '');
  if (compact.length <= 5) return `${compact}***`;
  return `${compact.slice(0, 3)}****${compact.slice(-2)}`;
}

export function registerAccount(params: {
  identifier: string;
  method: AuthMethod;
  password: string;
  inviteCodeInput?: string;
}): { ok: true; account: AccountRecord } | { ok: false; errorKey: 'exists' | 'invalidInvite' } {
  const accounts = loadAccounts();
  const normalizedId = normalizeIdentifier(params.identifier);

  if (accounts.some((acc) => normalizeIdentifier(acc.identifier) === normalizedId)) {
    return { ok: false, errorKey: 'exists' };
  }

  let referredByCode: string | null = null;
  const trimmedInvite = (params.inviteCodeInput ?? '').trim();
  if (trimmedInvite.length > 0) {
    const inviter = accounts.find(
      (acc) => acc.inviteCode.toUpperCase() === trimmedInvite.toUpperCase(),
    );
    if (!inviter) {
      return { ok: false, errorKey: 'invalidInvite' };
    }
    referredByCode = inviter.inviteCode;
  }

  const now = new Date();
  const newAccount: AccountRecord = {
    id: `acc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    identifier: params.identifier.trim(),
    method: params.method,
    passwordDigest: simpleDigest(params.password),
    inviteCode: generateUniqueInviteCode(accounts),
    referredByCode,
    balance: 0,
    totalDeposited: 0,
    totalCommission: 0,
    vipLevel: 0,
    activePackage: null,
    rouletteSpins: 1, // First-day free spin
    lastFridayGrantKey: now.getDay() === 5 ? getLocalDateKey(now) : null,
    lastRoulettePrize: null,
    rouletteHistory: [],
    createdAt: now.toISOString(),
  };

  accounts.push(newAccount);
  saveAccounts(accounts);
  setActiveAccountId(newAccount.id);

  return { ok: true, account: newAccount };
}

export function loginAccount(params: {
  identifier: string;
  password: string;
}): { ok: true; account: AccountRecord } | { ok: false; errorKey: 'notFound' | 'wrongPassword' } {
  const accounts = loadAccounts();
  const normalizedId = normalizeIdentifier(params.identifier);
  const found = accounts.find(
    (acc) => normalizeIdentifier(acc.identifier) === normalizedId,
  );
  if (!found) {
    return { ok: false, errorKey: 'notFound' };
  }
  if (found.passwordDigest !== simpleDigest(params.password)) {
    return { ok: false, errorKey: 'wrongPassword' };
  }
  setActiveAccountId(found.id);
  const hydrated = hydrateAccount(found);
  if (hydrated.changed) {
    saveAccounts(accounts.map((acc) => (acc.id === found.id ? hydrated.account : acc)));
  }
  return { ok: true, account: hydrated.account };
}

export function updateAccountPassword(params: {
  accountId: string;
  currentPassword: string;
  newPassword: string;
}):
  | { ok: true; account: AccountRecord }
  | {
      ok: false;
      errorKey: 'notFound' | 'wrongPassword' | 'tooShort' | 'samePassword';
    } {
  const accounts = loadAccounts();
  const account = accounts.find((acc) => acc.id === params.accountId);
  if (!account) {
    return { ok: false, errorKey: 'notFound' };
  }
  if (account.passwordDigest !== simpleDigest(params.currentPassword)) {
    return { ok: false, errorKey: 'wrongPassword' };
  }
  if (params.newPassword.length < 6) {
    return { ok: false, errorKey: 'tooShort' };
  }
  if (params.newPassword === params.currentPassword) {
    return { ok: false, errorKey: 'samePassword' };
  }

  account.passwordDigest = simpleDigest(params.newPassword);
  saveAccounts(accounts);
  return { ok: true, account: { ...account } };
}

export function recordDemoDeposit(
  accountId: string,
  amount: number,
): {
  updatedAccount: AccountRecord | null;
  distributedRewards: RewardRecord[];
} {
  if (!Number.isFinite(amount) || amount <= 0) {
    return { updatedAccount: null, distributedRewards: [] };
  }

  const accounts = loadAccounts();
  const rewards = loadRewards();
  const depositor = accounts.find((acc) => acc.id === accountId);
  if (!depositor) {
    return { updatedAccount: null, distributedRewards: [] };
  }

  const cleanAmount = Math.round(amount * 100) / 100;
  depositor.balance = Math.round((depositor.balance + cleanAmount) * 100) / 100;
  depositor.totalDeposited =
    Math.round((depositor.totalDeposited + cleanAmount) * 100) / 100;

  const distributedRewards: RewardRecord[] = [];
  let nextSponsorCode = depositor.referredByCode;
  const now = new Date().toISOString();

  for (const level of [1, 2, 3] as const) {
    if (!nextSponsorCode) break;
    const sponsor = accounts.find((acc) => acc.inviteCode === nextSponsorCode);
    if (!sponsor || sponsor.id === depositor.id) break;

    const rate = COMMISSION_RATES[level];
    const rewardAmount = Math.round(cleanAmount * rate * 100) / 100;

    if (rewardAmount > 0) {
      sponsor.balance = Math.round((sponsor.balance + rewardAmount) * 100) / 100;
      sponsor.totalCommission =
        Math.round((sponsor.totalCommission + rewardAmount) * 100) / 100;

      const entry: RewardRecord = {
        id: `rew_${Date.now()}_${level}_${Math.random().toString(36).slice(2, 6)}`,
        recipientCode: sponsor.inviteCode,
        sourceIdentifier: maskIdentifier(depositor.identifier),
        sourceCode: depositor.inviteCode,
        level,
        depositAmount: cleanAmount,
        ratePercent: Math.round(rate * 100),
        rewardAmount,
        createdAt: now,
      };
      rewards.unshift(entry);
      distributedRewards.push(entry);
    }

    nextSponsorCode = sponsor.referredByCode;
  }

  saveAccounts(accounts);
  saveRewards(rewards);

  return { updatedAccount: hydrateAccount(depositor).account, distributedRewards };
}

export function activateVipPackage(
  accountId: string,
  level: number,
):
  | { ok: true; account: AccountRecord; firstProfit: number }
  | { ok: false; errorKey: 'notFound' | 'invalidPackage' | 'insufficientBalance' } {
  const pkg = VIP_PACKAGES.find((p) => p.level === level);
  if (!pkg) return { ok: false, errorKey: 'invalidPackage' };

  const accounts = loadAccounts();
  const account = accounts.find((acc) => acc.id === accountId);
  if (!account) return { ok: false, errorKey: 'notFound' };

  if (account.balance < pkg.price) {
    return { ok: false, errorKey: 'insufficientBalance' };
  }

  const startedAt = new Date();
  const todayKey = getLocalDateKey(startedAt);
  const firstProfit = pkg.dailyProfit;
  // Expires at local 12:00 AM after all 30 daily payouts have been completed
  const expiresAt = new Date(
    startedAt.getFullYear(),
    startedAt.getMonth(),
    startedAt.getDate() + pkg.durationDays,
    0,
    0,
    0,
    0,
  );

  account.balance =
    Math.round((account.balance - pkg.price + firstProfit) * 100) / 100;
  account.vipLevel = pkg.level;
  account.activePackage = {
    level: pkg.level,
    code: pkg.code,
    price: pkg.price,
    dailyProfit: pkg.dailyProfit,
    dailyRatePercent: pkg.dailyRatePercent,
    durationDays: pkg.durationDays,
    daysClaimed: 1, // First 10% profit is credited immediately upon subscribing
    totalEarnedFromPackage: firstProfit,
    startedAt: startedAt.toISOString(),
    expiresAt: expiresAt.toISOString(),
    lastClaimedAt: startedAt.toISOString(),
    lastCreditedDateKey: todayKey,
    status: 'active',
  };

  saveAccounts(accounts);
  return { ok: true, account: { ...account }, firstProfit };
}

export interface DepositOrderRecord {
  id: string;
  accountId: string;
  type: 'deposit' | 'withdraw';
  amount: number;
  bankAccount: string;
  transactionId: string;
  receiptName?: string;
  status: 'completed';
  createdAt: string;
}

const ORDERS_KEY = 'bst_global_orders_v1';

export function loadOrders(accountId: string): DepositOrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as DepositOrderRecord[]).filter(
      (o) => o.accountId === accountId,
    );
  } catch {
    return [];
  }
}

export function saveOrder(order: DepositOrderRecord): void {
  try {
    const raw = window.localStorage.getItem(ORDERS_KEY);
    const existing = raw ? (JSON.parse(raw) as DepositOrderRecord[]) : [];
    const next = [order, ...(Array.isArray(existing) ? existing : [])].slice(0, 50);
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

export function recordDemoWithdrawal(
  accountId: string,
  amount: number,
):
  | { ok: true; account: AccountRecord }
  | { ok: false; errorKey: 'notFound' | 'insufficientBalance' | 'invalidAmount' } {
  if (!Number.isFinite(amount) || amount <= 0) {
    return { ok: false, errorKey: 'invalidAmount' };
  }
  const accounts = loadAccounts();
  const account = accounts.find((acc) => acc.id === accountId);
  if (!account) return { ok: false, errorKey: 'notFound' };
  if (account.balance < amount) {
    return { ok: false, errorKey: 'insufficientBalance' };
  }
  account.balance = Math.round((account.balance - amount) * 100) / 100;
  saveAccounts(accounts);
  return { ok: true, account: hydrateAccount(account).account };
}

export const ROULETTE_SEGMENTS: (1 | 5)[] = [1, 5, 1, 5, 1, 5, 1, 5];

export function spinRouletteWheel(
  accountId: string,
):
  | { ok: true; account: AccountRecord; segmentIndex: number; prize: 1 | 5 }
  | { ok: false; errorKey: 'notFound' | 'noSpins' } {
  const accounts = loadAccounts();
  const account = accounts.find((acc) => acc.id === accountId);
  if (!account) return { ok: false, errorKey: 'notFound' };
  if (account.rouletteSpins <= 0) return { ok: false, errorKey: 'noSpins' };

  const segmentIndex = Math.floor(Math.random() * ROULETTE_SEGMENTS.length);
  const prize = ROULETTE_SEGMENTS[segmentIndex];

  return { ok: true, account, segmentIndex, prize };
}

export function commitRouletteResult(
  accountId: string,
  prize: 1 | 5,
): AccountRecord | null {
  const accounts = loadAccounts();
  const account = accounts.find((acc) => acc.id === accountId);
  if (!account || account.rouletteSpins <= 0) return null;

  account.rouletteSpins = Math.max(0, account.rouletteSpins - 1);
  account.balance = Math.round((account.balance + prize) * 100) / 100;
  account.lastRoulettePrize = prize;
  account.rouletteHistory = [
    {
      id: `spn_${Date.now()}`,
      prize,
      createdAt: new Date().toISOString(),
    },
    ...(account.rouletteHistory ?? []),
  ].slice(0, 20);

  saveAccounts(accounts);
  return { ...account };
}

export function getTeamStats(inviteCode: string): TeamStats {
  const accounts = loadAccounts();
  const rewards = loadRewards().filter((r) => r.recipientCode === inviteCode);

  const l1 = accounts.filter((a) => a.referredByCode === inviteCode);
  const l1Codes = new Set(l1.map((a) => a.inviteCode));

  const l2 = accounts.filter(
    (a) => a.referredByCode !== null && l1Codes.has(a.referredByCode),
  );
  const l2Codes = new Set(l2.map((a) => a.inviteCode));

  const l3 = accounts.filter(
    (a) => a.referredByCode !== null && l2Codes.has(a.referredByCode),
  );

  return {
    l1,
    l2,
    l3,
    totalMembers: l1.length + l2.length + l3.length,
    rewards,
  };
}
```

## File: `src/components/BrandMark.tsx`

```tsx
import { useState } from 'react';

const LOGO_SRC = '/src/assets/images/bst_global_logo_1797646930057.jpg';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  orientation?: 'stacked' | 'inline';
}

export function BrandMark({
  size = 'md',
  showWordmark = true,
  orientation = 'stacked',
}: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const boxClass =
    size === 'sm'
      ? 'h-10 w-10 rounded-xl'
      : size === 'lg'
        ? 'h-20 w-20 rounded-2xl'
        : 'h-[72px] w-[72px] rounded-2xl';

  const wordmarkClass =
    size === 'sm'
      ? 'text-lg tracking-[0.14em]'
      : size === 'lg'
        ? 'text-3xl tracking-[0.16em]'
        : 'text-[22px] tracking-[0.14em]';

  return (
    <div
      className={
        orientation === 'inline'
          ? 'flex items-center gap-3'
          : 'flex flex-col items-center gap-3'
      }
    >
      <div
        className={`${boxClass} relative shrink-0 overflow-hidden bg-[#0E0D0B] ring-1 ring-[#D4AF37]/50 shadow-[0_12px_32px_-8px_rgba(212,175,55,0.35)]`}
      >
        {!imgFailed ? (
          <img
            src={LOGO_SRC}
            alt="BST global logo"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full scale-[1.24] object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#1A160D] via-[#0B0A08] to-[#1A160D]">
            <svg
              viewBox="0 0 64 64"
              className="h-3/4 w-3/4"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r="24"
                stroke="#D4AF37"
                strokeWidth="1.5"
              />
              <ellipse
                cx="32"
                cy="32"
                rx="12"
                ry="24"
                stroke="#D4AF37"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
              <text
                x="32"
                y="37"
                textAnchor="middle"
                fill="#F0D788"
                fontSize="16"
                fontWeight="700"
                fontFamily="Cinzel, serif"
              >
                BST
              </text>
            </svg>
          </div>
        )}
      </div>

      {showWordmark && (
        <span
          dir="ltr"
          style={{ fontFamily: 'var(--font-display)' }}
          className={`${wordmarkClass} whitespace-nowrap font-bold text-[#F5F1E6]`}
        >
          BST <span className="text-[#E6C96D]">global</span>
        </span>
      )}
    </div>
  );
}
```

## File: `src/components/AuthForm.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import {
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  Shield,
  Ticket,
} from 'lucide-react';
import {
  COUNTRY_CODES,
  TRANSLATIONS,
  type AuthMethod,
  type AuthMode,
  type Lang,
} from '../data/translations';
import {
  loginAccount,
  parseInviteCodeFromUrl,
  registerAccount,
  type AccountRecord,
} from '../utils/referralStore';

export type AuthSession = AccountRecord;

interface AuthFormProps {
  lang: Lang;
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onAuthenticated: (session: AuthSession) => void;
}

export function AuthForm({
  lang,
  mode,
  onModeChange,
  onOpenLegal,
  onAuthenticated,
}: AuthFormProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  const [method, setMethod] = useState<AuthMethod>('email');
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0].code);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [securityPassword, setSecurityPassword] = useState('');
  const [inviteCode, setInviteCode] = useState(() => parseInviteCodeFromUrl());
  const [agreed, setAgreed] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showSecurityPassword, setShowSecurityPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (nextMode: AuthMode) => {
    setError(null);
    setSuccess(null);
    onModeChange(nextMode);
  };

  const switchMethod = (nextMethod: AuthMethod) => {
    setError(null);
    setSuccess(null);
    setMethod(nextMethod);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!agreed) {
      setError(t.validationAgree);
      return;
    }

    if (method === 'email') {
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
      if (!emailValid) {
        setError(t.validationEmail);
        return;
      }
    } else {
      const digitsOnly = phone.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        setError(t.validationPhone);
        return;
      }
    }

    if (password.trim().length < 6) {
      setError(t.validationPassword);
      return;
    }

    if (mode === 'register' && securityPassword.trim().length < 4) {
      setError(t.validationSecurity);
      return;
    }

    setSubmitting(true);
    const identifier =
      method === 'email' ? email.trim() : `${countryCode} ${phone.trim()}`;

    window.setTimeout(() => {
      if (mode === 'register') {
        const result = registerAccount({
          identifier,
          method,
          password,
          inviteCodeInput: inviteCode,
        });
        if (!result.ok) {
          setSubmitting(false);
          if (result.errorKey === 'exists') {
            setError(
              lang === 'ar'
                ? 'هذا الحساب مسجل بالفعل، يمكنك تسجيل الدخول مباشرة.'
                : 'This account is already registered. Please sign in instead.',
            );
          } else {
            setError(
              lang === 'ar'
                ? 'رمز الدعوة غير موجود. اتركه فارغاً أو أدخل رمزاً صحيحاً.'
                : 'Invitation code not found. Leave it blank or enter a valid code.',
            );
          }
          return;
        }
        setSubmitting(false);
        setSuccess(
          lang === 'ar'
            ? `تم إنشاء حسابك بنجاح · رمز دعوتك: ${result.account.inviteCode}`
            : `Account created · Your invite code: ${result.account.inviteCode}`,
        );
        window.setTimeout(() => {
          onAuthenticated(result.account);
        }, 550);
        return;
      }

      const loginResult = loginAccount({ identifier, password });
      if (!loginResult.ok) {
        setSubmitting(false);
        if (loginResult.errorKey === 'notFound') {
          setError(
            lang === 'ar'
              ? 'لا يوجد حساب بهذه البيانات في هذا المتصفح، أنشئ حساباً أولاً.'
              : 'No account found with these details in this browser. Please sign up first.',
          );
        } else {
          setError(
            lang === 'ar'
              ? 'كلمة المرور غير صحيحة.'
              : 'Incorrect password.',
          );
        }
        return;
      }

      setSubmitting(false);
      setSuccess(t.successLogin);
      window.setTimeout(() => {
        onAuthenticated(loginResult.account);
      }, 400);
    }, 260);
  };

  const emailTabLabel =
    mode === 'register' ? t.emailRegisterTab : t.emailLoginTab;
  const phoneTabLabel =
    mode === 'register' ? t.phoneRegisterTab : t.phoneLoginTab;

  return (
    <div className="relative w-full overflow-hidden rounded-[28px] bg-[#111114] ring-1 ring-[#D4AF37]/25 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.92)]">
      {/* Top metallic gold rim accent */}
      <div className="bst-gold-rim h-[3px] w-full" aria-hidden="true" />

      <div className="px-6 py-7 sm:px-8 sm:py-8">
        {/* Heading + switch link */}
        <div className="mb-6">
          <h1 className="text-[28px] font-bold leading-tight text-[#F5F1E6] sm:text-[32px]">
            {mode === 'register' ? t.registerTitle : t.loginTitle}
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#9F9A8E]">
            <span>
              {mode === 'register' ? t.alreadyHaveAccount : t.noAccountYet}
            </span>
            <button
              type="button"
              onClick={() =>
                switchMode(mode === 'register' ? 'login' : 'register')
              }
              className="cursor-pointer whitespace-nowrap font-semibold text-[#E6C96D] underline decoration-[#D4AF37]/70 underline-offset-4 transition-colors hover:text-[#F6E4A4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111114]"
            >
              {mode === 'register' ? t.goToLogin : t.goToRegister}
            </button>
          </p>
        </div>

        {/* Segmented Email / Phone Toggle */}
        <div
          role="tablist"
          aria-label={mode === 'register' ? t.registerTitle : t.loginTitle}
          className="mb-6 grid grid-cols-2 rounded-full bg-[#09090B] p-1 ring-1 ring-white/8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={method === 'email'}
            onClick={() => switchMethod('email')}
            className={`min-h-[44px] cursor-pointer rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              method === 'email'
                ? 'bg-gradient-to-b from-[#231E12] to-[#16130C] text-[#F0D788] ring-1 ring-[#D4AF37]/50 shadow-[0_6px_18px_-8px_rgba(212,175,55,0.45)]'
                : 'text-[#9F9A8E] hover:text-[#F5F1E6]'
            }`}
          >
            {emailTabLabel}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={method === 'phone'}
            onClick={() => switchMethod('phone')}
            className={`min-h-[44px] cursor-pointer rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              method === 'phone'
                ? 'bg-gradient-to-b from-[#231E12] to-[#16130C] text-[#F0D788] ring-1 ring-[#D4AF37]/50 shadow-[0_6px_18px_-8px_rgba(212,175,55,0.45)]'
                : 'text-[#9F9A8E] hover:text-[#F5F1E6]'
            }`}
          >
            {phoneTabLabel}
          </button>
        </div>

        {/* Auth Form */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {method === 'email' ? (
            <div className="relative">
              <span
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#9F9A8E] ${
                  isRtl ? 'right-4' : 'left-4'
                }`}
                aria-hidden="true"
              >
                <Mail className="h-[18px] w-[18px]" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                autoComplete="email"
                dir="ltr"
                className={`h-[52px] w-full rounded-2xl bg-[#0B0B0E] text-[15px] text-[#F5F1E6] placeholder-[#7C776C] ring-1 ring-white/10 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/80 ${
                  isRtl ? 'pr-11 pl-4 text-right' : 'pl-11 pr-4 text-left'
                }`}
              />
            </div>
          ) : (
            <div className="flex gap-2.5" dir="ltr">
              <div className="relative shrink-0">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="h-[52px] appearance-none rounded-2xl bg-[#0B0B0E] pl-3.5 pr-8 text-sm font-semibold tabular-nums text-[#F0D788] ring-1 ring-white/10 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/80"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option
                      key={c.code}
                      value={c.code}
                      className="bg-[#111114] text-[#F5F1E6]"
                    >
                      {c.flag} {c.code}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9F9A8E]"
                  aria-hidden="true"
                />
              </div>

              <div className="relative flex-1">
                <span
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#9F9A8E]"
                  aria-hidden="true"
                >
                  <Phone className="h-[18px] w-[18px]" />
                </span>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.phonePlaceholder}
                  autoComplete="tel"
                  className="h-[52px] w-full rounded-2xl bg-[#0B0B0E] pl-11 pr-4 text-[15px] tabular-nums text-[#F5F1E6] placeholder-[#7C776C] ring-1 ring-white/10 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/80"
                />
              </div>
            </div>
          )}

          {/* Password */}
          <div className="relative">
            <span
              className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#9F9A8E] ${
                isRtl ? 'right-4' : 'left-4'
              }`}
              aria-hidden="true"
            >
              <Lock className="h-[18px] w-[18px]" />
            </span>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.passwordPlaceholder}
              autoComplete={
                mode === 'register' ? 'new-password' : 'current-password'
              }
              className={`h-[52px] w-full rounded-2xl bg-[#0B0B0E] text-[15px] text-[#F5F1E6] placeholder-[#7C776C] ring-1 ring-white/10 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/80 ${
                isRtl ? 'pr-11 pl-12' : 'pl-11 pr-12'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? t.hidePassword : t.showPassword}
              className={`absolute top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-[#9F9A8E] transition-colors hover:text-[#F0D788] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                isRtl ? 'left-1.5' : 'right-1.5'
              }`}
            >
              {showPassword ? (
                <EyeOff className="h-[18px] w-[18px]" />
              ) : (
                <Eye className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>

          {/* Security Password (Sign Up only) */}
          {mode === 'register' && (
            <div className="relative">
              <span
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#9F9A8E] ${
                  isRtl ? 'right-4' : 'left-4'
                }`}
                aria-hidden="true"
              >
                <Shield className="h-[18px] w-[18px]" />
              </span>
              <input
                type={showSecurityPassword ? 'text' : 'password'}
                value={securityPassword}
                onChange={(e) => setSecurityPassword(e.target.value)}
                placeholder={t.securityPasswordPlaceholder}
                autoComplete="new-password"
                className={`h-[52px] w-full rounded-2xl bg-[#0B0B0E] text-[15px] text-[#F5F1E6] placeholder-[#7C776C] ring-1 ring-white/10 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/80 ${
                  isRtl ? 'pr-11 pl-12' : 'pl-11 pr-12'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowSecurityPassword((prev) => !prev)}
                aria-label={
                  showSecurityPassword ? t.hidePassword : t.showPassword
                }
                className={`absolute top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-xl text-[#9F9A8E] transition-colors hover:text-[#F0D788] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isRtl ? 'left-1.5' : 'right-1.5'
                }`}
              >
                {showSecurityPassword ? (
                  <EyeOff className="h-[18px] w-[18px]" />
                ) : (
                  <Eye className="h-[18px] w-[18px]" />
                )}
              </button>
            </div>
          )}

          {/* Invitation code (Sign Up only) */}
          {mode === 'register' && (
            <div className="relative">
              <span
                className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#9F9A8E] ${
                  isRtl ? 'right-4' : 'left-4'
                }`}
                aria-hidden="true"
              >
                <Ticket className="h-[18px] w-[18px]" />
              </span>
              <input
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                placeholder={t.inviteCodePlaceholder}
                dir="ltr"
                className={`h-[52px] w-full rounded-2xl bg-[#0B0B0E] text-[15px] tabular-nums text-[#F5F1E6] placeholder-[#7C776C] ring-1 ring-white/10 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/80 ${
                  isRtl ? 'pr-11 pl-4 text-right' : 'pl-11 pr-4 text-left'
                }`}
              />
            </div>
          )}

          {/* Terms & Privacy Checkbox */}
          <div className="flex items-center justify-center gap-2.5 pt-1 text-[13px] leading-relaxed text-[#A8A397]">
            <button
              type="button"
              role="checkbox"
              aria-checked={agreed}
              aria-label={`${t.agreePrefix} ${t.privacyPolicy} ${t.andWord} ${t.termsOfUse}`}
              onClick={() => setAgreed((prev) => !prev)}
              className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                agreed
                  ? 'bg-gradient-to-br from-[#F0D788] to-[#B89027] text-[#0B0A07]'
                  : 'bg-[#0B0B0E] ring-1 ring-[#D4AF37]/45'
              }`}
            >
              {agreed && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
            </button>
            <p className="text-center">
              <span>{t.agreePrefix} </span>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="cursor-pointer font-semibold text-[#E6C96D] underline decoration-[#D4AF37]/50 underline-offset-4 transition-colors hover:text-[#F6E4A4]"
              >
                {t.privacyPolicy}
              </button>
              <span> {t.andWord} </span>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="cursor-pointer font-semibold text-[#E6C96D] underline decoration-[#D4AF37]/50 underline-offset-4 transition-colors hover:text-[#F6E4A4]"
              >
                {t.termsOfUse}
              </button>
            </p>
          </div>

          {/* Inline Error / Success Feedback */}
          {error && (
            <div
              role="alert"
              className="rounded-xl bg-[#2A1414] px-4 py-3 text-center text-sm font-medium text-[#FCA5A5] ring-1 ring-[#EF4444]/35"
            >
              {error}
            </div>
          )}
          {success && (
            <div
              role="status"
              className="rounded-xl bg-[#1E1A0D] px-4 py-3 text-center text-sm font-medium text-[#F0D788] ring-1 ring-[#D4AF37]/45"
            >
              {success}
            </div>
          )}

          {/* Primary Gold Action */}
          <button
            type="submit"
            disabled={submitting}
            className="bst-gold-btn mt-2 flex h-[52px] w-full cursor-pointer items-center justify-center rounded-2xl text-[16px] font-bold tracking-wide disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D788] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111114]"
          >
            {mode === 'register' ? t.submitRegister : t.submitLogin}
          </button>
        </form>
      </div>
    </div>
  );
}
```

## File: `src/components/LegalModal.tsx`

```tsx
import { X } from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';

interface LegalModalProps {
  lang: Lang;
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ lang, type, onClose }: LegalModalProps) {
  if (!type) return null;
  const t = TRANSLATIONS[lang];
  const title = type === 'privacy' ? t.privacyPolicy : t.termsOfUse;
  const paragraphs = type === 'privacy' ? t.privacyContent : t.termsContent;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bst-legal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-[24px] bg-[#111114] ring-1 ring-[#D4AF37]/30 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
      >
        <div className="bst-gold-rim h-[2px] w-full" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-white/8 px-6 py-4">
          <h2 id="bst-legal-title" className="text-lg font-bold text-[#F5F1E6]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#9F9A8E] transition-colors hover:bg-white/6 hover:text-[#F5F1E6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-4 px-6 py-5 text-sm leading-7 text-[#C8C2B4]">
          {paragraphs.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div className="flex justify-end border-t border-white/8 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="bst-gold-btn h-11 cursor-pointer rounded-xl px-6 text-sm font-bold"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
```

## File: `src/components/SupportWidget.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Headphones, MessageCircle, Send, X } from 'lucide-react';
import { TRANSLATIONS, type Lang } from '../data/translations';

const SUPPORT_AVATAR_SRC = '/src/assets/images/bst_support_avatar_1797646931193.jpg';
export const SUPPORT_PHONE = '+213778408182';
export const MANAGER_WHATSAPP_URL = 'https://wa.me/213778408182';
export const TELEGRAM_GROUP_URL = 'https://t.me/pityrk';

interface ChatMessage {
  id: number;
  sender: 'agent' | 'user';
  text: string;
}

interface SupportWidgetProps {
  lang: Lang;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

export function SupportWidget({ lang, isOpen, onToggle }: SupportWidgetProps) {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copiedTarget, setCopiedTarget] = useState<'whatsapp' | 'telegram' | null>(null);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const handleCopy = async (target: 'whatsapp' | 'telegram', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback ignored inside restricted iframes
    }
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 1800);
  };

  const handleQuickQuestion = (index: number) => {
    const question = t.supportQuick[index];
    const reply = t.supportReplies[index];
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text: question },
      { id: Date.now() + 1, sender: 'agent', text: reply },
    ]);
  };

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'user', text },
      { id: Date.now() + 1, sender: 'agent', text: t.supportReplies[3] },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={() => onToggle(false)}
    >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="bst-support-title"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82svh] w-full max-w-md flex-col overflow-hidden rounded-[24px] bg-[#111114] ring-1 ring-[#D4AF37]/35 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="bst-gold-rim h-[2px] w-full shrink-0" aria-hidden="true" />

            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/8 px-5 py-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-[#D4AF37]/60">
                  {!avatarFailed ? (
                    <img
                      src={SUPPORT_AVATAR_SRC}
                      alt={t.supportTitle}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#1A160D] text-[#F0D788]">
                      <Headphones className="h-5 w-5" />
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <h2
                    id="bst-support-title"
                    className="truncate text-base font-bold text-[#F5F1E6]"
                  >
                    {t.supportTitle}
                  </h2>
                  <p className="truncate text-xs text-[#9F9A8E]">
                    {t.supportSubtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label={t.close}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[#9F9A8E] transition-colors hover:bg-white/6 hover:text-[#F5F1E6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Direct Contact Channels: Manager WhatsApp & Telegram Group */}
            <div className="space-y-2.5 border-b border-white/8 bg-[#16140D] px-5 py-3.5">
              {/* Manager WhatsApp */}
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#A8A397]">
                    {lang === 'ar'
                      ? 'واتساب المدير الخاص بك'
                      : 'Your Personal Manager (WhatsApp)'}
                  </p>
                  <a
                    href={MANAGER_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-bold tabular-nums text-[#F0D788] hover:text-[#F7E5A8]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#34D399]" />
                    <span>{SUPPORT_PHONE}</span>
                  </a>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('whatsapp', SUPPORT_PHONE)}
                    className="flex h-9 cursor-pointer items-center gap-1 rounded-xl bg-[#0B0B0E] px-2.5 text-xs font-semibold text-[#EAE4D5] ring-1 ring-[#D4AF37]/30 transition-colors hover:bg-[#221D12]"
                  >
                    {copiedTarget === 'whatsapp' ? (
                      <Check className="h-3.5 w-3.5 text-[#34D399]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#E6C96D]" />
                    )}
                    <span>
                      {copiedTarget === 'whatsapp'
                        ? lang === 'ar'
                          ? 'تم'
                          : 'Copied'
                        : lang === 'ar'
                          ? 'نسخ'
                          : 'Copy'}
                    </span>
                  </button>
                  <a
                    href={MANAGER_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bst-gold-btn flex h-9 items-center gap-1 rounded-xl px-3 text-xs font-bold whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                  </a>
                </div>
              </div>

              <div className="h-px bg-white/8" aria-hidden="true" />

              {/* Telegram Group */}
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#A8A397]">
                    {lang === 'ar' ? 'قروب التيليجرام' : 'Telegram Group'}
                  </p>
                  <a
                    href={TELEGRAM_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="mt-0.5 inline-flex items-center gap-1.5 truncate text-sm font-bold text-[#F0D788] hover:text-[#F7E5A8]"
                  >
                    <Send className="h-3.5 w-3.5 shrink-0 text-[#E6C96D]" />
                    <span className="truncate">t.me/pityrk</span>
                  </a>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy('telegram', TELEGRAM_GROUP_URL)}
                    className="flex h-9 cursor-pointer items-center gap-1 rounded-xl bg-[#0B0B0E] px-2.5 text-xs font-semibold text-[#EAE4D5] ring-1 ring-[#D4AF37]/30 transition-colors hover:bg-[#221D12]"
                  >
                    {copiedTarget === 'telegram' ? (
                      <Check className="h-3.5 w-3.5 text-[#34D399]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[#E6C96D]" />
                    )}
                    <span>
                      {copiedTarget === 'telegram'
                        ? lang === 'ar'
                          ? 'تم'
                          : 'Copied'
                        : lang === 'ar'
                          ? 'نسخ'
                          : 'Copy'}
                    </span>
                  </button>
                  <a
                    href={TELEGRAM_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bst-gold-btn flex h-9 items-center gap-1 rounded-xl px-3 text-xs font-bold whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{lang === 'ar' ? 'انضمام' : 'Join'}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Deposit Delay Notice */}
            <div className="mx-5 mt-3.5 shrink-0 rounded-2xl bg-[#18150D] p-3.5 ring-1 ring-[#D4AF37]/30">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0B0B0E] text-[#E6C96D] ring-1 ring-[#D4AF37]/30">
                  <Send className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1 space-y-2">
                  <p className="text-xs leading-5 text-[#EAE4D5]">
                    {lang === 'ar'
                      ? 'إذا لم يصل الإيداع الخاص بك، تواصل مع مدير التيليجرام. لا تنسَ الاحتفاظ بوصل الدفع.'
                      : 'If your deposit has not arrived, contact the Telegram manager. Do not forget to keep your payment receipt.'}
                  </p>
                  <a
                    href={TELEGRAM_GROUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0B0B0E] px-3 text-[11px] font-bold text-[#F0D788] ring-1 ring-[#D4AF37]/40 transition-colors hover:bg-[#231D11]"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>
                      {lang === 'ar'
                        ? 'تواصل مع مدير التيليجرام'
                        : 'Contact Telegram Manager'}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              <div className="max-w-[90%] rounded-2xl bg-[#18181D] px-4 py-3 text-sm leading-relaxed text-[#EAE4D5] ring-1 ring-white/8">
                {t.supportWelcome}
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {t.supportQuick.map((q, idx) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleQuickQuestion(idx)}
                    className="min-h-[38px] cursor-pointer rounded-xl bg-[#0B0B0E] px-3 py-1.5 text-start text-xs font-medium text-[#E6C96D] ring-1 ring-[#D4AF37]/30 transition-colors hover:bg-[#1E1A0D] hover:ring-[#D4AF37]/60"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-br from-[#F0D788] to-[#C8A133] font-medium text-[#0B0A07]'
                        : 'bg-[#18181D] text-[#EAE4D5] ring-1 ring-white/8'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 border-t border-white/8 bg-[#0C0C0F] px-4 py-3"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.supportPlaceholder}
                className="h-11 flex-1 rounded-xl bg-[#151519] px-3.5 text-sm text-[#F5F1E6] placeholder-[#7C776C] ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/75"
              />
              <button
                type="submit"
                aria-label={t.supportSend}
                className="bst-gold-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl"
              >
                <Send
                  className={`h-4 w-4 ${isRtl ? '-scale-x-100' : ''}`}
                />
              </button>
            </form>
          </div>
    </div>
  );
}
```

## File: `src/components/ChangePasswordModal.tsx`

```tsx
import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Lang } from '../data/translations';
import {
  updateAccountPassword,
  type AccountRecord,
} from '../utils/referralStore';

interface ChangePasswordModalProps {
  lang: Lang;
  isOpen: boolean;
  accountId: string;
  onAccountUpdated: (updated: AccountRecord) => void;
  onClose: () => void;
}

const COPY = {
  ar: {
    title: 'الأمان وكلمة المرور',
    subtitle: 'قم بتحديث كلمة مرور حسابك للحفاظ على أمانه.',
    currentLabel: 'كلمة المرور الحالية',
    currentPlaceholder: 'أدخل كلمة المرور الحالية',
    newLabel: 'كلمة المرور الجديدة',
    newPlaceholder: '6 أحرف على الأقل',
    confirmLabel: 'تأكيد كلمة المرور الجديدة',
    confirmPlaceholder: 'أعد إدخال كلمة المرور الجديدة',
    saveBtn: 'حفظ كلمة المرور الجديدة',
    close: 'إغلاق',
    show: 'إظهار كلمة المرور',
    hide: 'إخفاء كلمة المرور',
    errRequired: 'يرجى تعبئة جميع الحقول.',
    errWrongCurrent: 'كلمة المرور الحالية غير صحيحة.',
    errTooShort: 'يجب أن تتكون كلمة المرور الجديدة من 6 أحرف على الأقل.',
    errMismatch: 'كلمتا المرور الجديدتان غير متطابقتين.',
    errSame: 'يجب أن تكون كلمة المرور الجديدة مختلفة عن الحالية.',
    errNotFound: 'تعذر العثور على الحساب. يرجى تسجيل الدخول مجدداً.',
    successMsg: 'تم تغيير كلمة مرور حسابك بنجاح.',
  },
  en: {
    title: 'Security & Password',
    subtitle: 'Update your account password to keep your account secure.',
    currentLabel: 'Current Password',
    currentPlaceholder: 'Enter current password',
    newLabel: 'New Password',
    newPlaceholder: 'At least 6 characters',
    confirmLabel: 'Confirm New Password',
    confirmPlaceholder: 'Re-enter new password',
    saveBtn: 'Save New Password',
    close: 'Close',
    show: 'Show password',
    hide: 'Hide password',
    errRequired: 'Please fill in all fields.',
    errWrongCurrent: 'Your current password is incorrect.',
    errTooShort: 'New password must be at least 6 characters long.',
    errMismatch: 'The new passwords do not match.',
    errSame: 'New password must be different from your current password.',
    errNotFound: 'Account not found. Please sign in again.',
    successMsg: 'Your account password has been updated successfully.',
  },
} as const;

export function ChangePasswordModal({
  lang,
  isOpen,
  accountId,
  onAccountUpdated,
  onClose,
}: ChangePasswordModalProps) {
  const c = COPY[lang];

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setShowCurrent(false);
    setShowNew(false);
    setShowConfirm(false);
    setFeedback(null);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setFeedback({ type: 'error', text: c.errRequired });
      return;
    }
    if (newPassword.length < 6) {
      setFeedback({ type: 'error', text: c.errTooShort });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({ type: 'error', text: c.errMismatch });
      return;
    }

    const result = updateAccountPassword({
      accountId,
      currentPassword,
      newPassword,
    });

    if (!result.ok) {
      const msgMap = {
        notFound: c.errNotFound,
        wrongPassword: c.errWrongCurrent,
        tooShort: c.errTooShort,
        samePassword: c.errSame,
      } as const;
      setFeedback({ type: 'error', text: msgMap[result.errorKey] });
      return;
    }

    onAccountUpdated(result.account);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setFeedback({ type: 'success', text: c.successMsg });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="change-password-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-[24px] bg-[#111114] ring-1 ring-[#D4AF37]/30 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
      >
        <div className="bst-gold-rim h-[2px] w-full" aria-hidden="true" />

        <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1E1A0F] text-[#E6C96D] ring-1 ring-[#D4AF37]/30">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="change-password-title"
                className="text-base font-bold text-[#F5F1E6]"
              >
                {c.title}
              </h2>
              <p className="text-xs text-[#9F9A8E]">{c.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={c.close}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#9F9A8E] transition-colors hover:bg-white/6 hover:text-[#F5F1E6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5">
          {/* Current Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="current-password-input"
              className="text-xs font-semibold text-[#EAE4D5]"
            >
              {c.currentLabel}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9F9A8E]" />
              <input
                id="current-password-input"
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder={c.currentPlaceholder}
                autoComplete="current-password"
                className="h-12 w-full rounded-xl bg-[#0B0B0E] ps-10 pe-11 text-sm text-[#F5F1E6] placeholder-[#6B665C] ring-1 ring-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((prev) => !prev)}
                aria-label={showCurrent ? c.hide : c.show}
                className="absolute end-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#9F9A8E] hover:text-[#F0D788]"
              >
                {showCurrent ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* New Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="new-password-input"
              className="text-xs font-semibold text-[#EAE4D5]"
            >
              {c.newLabel}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9F9A8E]" />
              <input
                id="new-password-input"
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={c.newPlaceholder}
                autoComplete="new-password"
                className="h-12 w-full rounded-xl bg-[#0B0B0E] ps-10 pe-11 text-sm text-[#F5F1E6] placeholder-[#6B665C] ring-1 ring-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                aria-label={showNew ? c.hide : c.show}
                className="absolute end-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#9F9A8E] hover:text-[#F0D788]"
              >
                {showNew ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Confirm New Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="confirm-password-input"
              className="text-xs font-semibold text-[#EAE4D5]"
            >
              {c.confirmLabel}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9F9A8E]" />
              <input
                id="confirm-password-input"
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={c.confirmPlaceholder}
                autoComplete="new-password"
                className="h-12 w-full rounded-xl bg-[#0B0B0E] ps-10 pe-11 text-sm text-[#F5F1E6] placeholder-[#6B665C] ring-1 ring-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={showConfirm ? c.hide : c.show}
                className="absolute end-2 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#9F9A8E] hover:text-[#F0D788]"
              >
                {showConfirm ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {feedback && (
            <div
              role={feedback.type === 'error' ? 'alert' : 'status'}
              className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-xs font-medium ring-1 sm:text-sm ${
                feedback.type === 'error'
                  ? 'bg-[#2A1414] text-[#FCA5A5] ring-[#EF4444]/35'
                  : 'bg-[#1D190E] text-[#F0D788] ring-[#D4AF37]/40'
              }`}
            >
              {feedback.type === 'error' ? (
                <AlertCircle className="h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <button
            type="submit"
            className="bst-gold-btn h-12 w-full cursor-pointer rounded-xl text-sm font-bold"
          >
            {c.saveBtn}
          </button>
        </form>
      </div>
    </div>
  );
}
```

## File: `src/components/DashboardModal.tsx`

```tsx
import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { DASHBOARD_COPY, type ModalKind } from '../data/dashboardData';
import { TRANSLATIONS, type Lang } from '../data/translations';
import { VIP_PACKAGES, formatCurrency } from '../data/vipPackages';
import { recordDemoDeposit, type AccountRecord } from '../utils/referralStore';

interface DashboardModalProps {
  lang: Lang;
  kind: ModalKind;
  account: AccountRecord | null;
  onAccountUpdated: (updated: AccountRecord) => void;
  onClose: () => void;
}

const PRESET_AMOUNTS = VIP_PACKAGES.map((p) => p.price); // [100, 250, 500, 1000, 1500, 2000, 3000]

export function DashboardModal({
  lang,
  kind,
  account,
  onAccountUpdated,
  onClose,
}: DashboardModalProps) {
  const [amountInput, setAmountInput] = useState('100');
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!kind) return null;
  const copy = DASHBOARD_COPY[lang].modals[kind];
  const closeLabel = TRANSLATIONS[lang].close;

  const handleDeposit = (event: FormEvent) => {
    event.preventDefault();
    if (!account) return;
    const numeric = Number(amountInput);
    if (!Number.isFinite(numeric) || numeric <= 0) {
      setFeedback(
        lang === 'ar'
          ? 'يرجى إدخال مبلغ صحيح أكبر من صفر.'
          : 'Please enter a valid amount greater than zero.',
      );
      return;
    }

    const { updatedAccount, distributedRewards } = recordDemoDeposit(
      account.id,
      numeric,
    );
    if (!updatedAccount) return;

    onAccountUpdated(updatedAccount);

    if (distributedRewards.length > 0) {
      const totalDistributed = distributedRewards.reduce(
        (sum, r) => sum + r.rewardAmount,
        0,
      );
      setFeedback(
        lang === 'ar'
          ? `تم شحن ${formatCurrency(numeric, lang)} إلى رصيدك وتوزيع عمولة إحالة بقيمة ${formatCurrency(totalDistributed, lang)} على الداعين (${distributedRewards
              .map((r) => `L${r.level}: ${r.ratePercent}%`)
              .join(' · ')}).`
          : `Recharged ${formatCurrency(numeric, lang)} and distributed ${formatCurrency(totalDistributed, lang)} referral rewards (${distributedRewards
              .map((r) => `L${r.level}: ${r.ratePercent}%`)
              .join(' · ')}).`,
      );
    } else {
      setFeedback(
        lang === 'ar'
          ? `تم شحن ${formatCurrency(numeric, lang)} إلى رصيدك بنجاح. يمكنك الآن تفعيل باقة VIP من تبويب «تحديد الكمية».`
          : `Recharged ${formatCurrency(numeric, lang)}. You can now activate a VIP package in the Quantify tab.`,
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={() => {
        setFeedback(null);
        onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bst-dash-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-[24px] bg-[#111114] ring-1 ring-[#D4AF37]/30 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
      >
        <div className="bst-gold-rim h-[2px] w-full" aria-hidden="true" />
        <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
          <h2
            id="bst-dash-modal-title"
            className="text-lg font-bold text-[#F5F1E6]"
          >
            {copy.title}
          </h2>
          <button
            type="button"
            onClick={() => {
              setFeedback(null);
              onClose();
            }}
            aria-label={closeLabel}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#9F9A8E] transition-colors hover:bg-white/6 hover:text-[#F5F1E6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5 text-sm leading-7 text-[#C8C2B4]">
          {copy.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {kind === 'deposit' && account && (
            <form
              onSubmit={handleDeposit}
              className="space-y-3 rounded-2xl bg-[#0B0B0E] p-4 ring-1 ring-[#D4AF37]/25"
            >
              <p className="text-xs font-bold text-[#E6C96D]">
                {lang === 'ar'
                  ? 'شحن الحساب بالدرهم المغربي (د.م.) لباقات VIP وعمولة 15%'
                  : 'Recharge in Moroccan Dirham (MAD) for VIP tiers & 15% commission'}
              </p>

              <div className="grid grid-cols-4 gap-2">
                {PRESET_AMOUNTS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setAmountInput(String(val))}
                    className={`h-9 cursor-pointer rounded-xl px-1 text-xs font-bold tabular-nums transition-colors ${
                      Number(amountInput) === val
                        ? 'bst-gold-btn'
                        : 'bg-[#151519] text-[#EAE4D5] ring-1 ring-white/10 hover:ring-[#D4AF37]/40'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>

              <div className="relative">
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  dir="ltr"
                  className="h-11 w-full rounded-xl bg-[#151519] px-4 text-sm font-bold tabular-nums text-[#F5F1E6] ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/75"
                />
                <span className="pointer-events-none absolute top-1/2 -translate-y-1/2 text-xs font-semibold text-[#E6C96D] ltr:right-3 rtl:left-3">
                  {lang === 'ar' ? 'د.م.' : 'MAD'}
                </span>
              </div>

              {feedback && (
                <p
                  role="status"
                  className="rounded-xl bg-[#1D190E] px-3 py-2 text-xs font-medium leading-relaxed text-[#F0D788] ring-1 ring-[#D4AF37]/35"
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                className="bst-gold-btn h-11 w-full cursor-pointer rounded-xl text-sm font-bold"
              >
                {lang === 'ar' ? 'تأكيد شحن الحساب' : 'Confirm Recharge'}
              </button>
            </form>
          )}
        </div>

        <div className="flex justify-end border-t border-white/8 px-5 py-4">
          <button
            type="button"
            onClick={() => {
              setFeedback(null);
              onClose();
            }}
            className="h-10 cursor-pointer rounded-xl bg-[#18181D] px-5 text-sm font-semibold text-[#EAE4D5] ring-1 ring-white/10 hover:bg-[#22222A]"
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
```

## File: `src/components/DashboardView.tsx`

```tsx
import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Bell,
  CheckCircle2,
  Crown,
  Download,
  Gift,
  Globe,
  Headphones,
  Home,
  Lock,
  LogOut,
  ShieldCheck,
  User,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import {
  DASHBOARD_COPY,
  SAMPLE_WITHDRAWALS,
  type DashboardTab,
  type ModalKind,
} from '../data/dashboardData';
import type { Lang } from '../data/translations';
import { BrandMark } from './BrandMark';
import { DashboardModal } from './DashboardModal';
import { InviteView } from './InviteView';
import { QuantifyView } from './QuantifyView';
import { DepositPage } from './DepositPage';
import { RouletteView } from './RouletteView';
import { ChangePasswordModal } from './ChangePasswordModal';
import { formatCurrency } from '../data/vipPackages';
import type { AccountRecord } from '../utils/referralStore';

interface DashboardViewProps {
  lang: Lang;
  session: AccountRecord;
  onAccountUpdated: (updated: AccountRecord) => void;
  onToggleLang: () => void;
  onOpenSupport: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
  onSignOut: () => void;
}

export function DashboardView({
  lang,
  session,
  onAccountUpdated,
  onToggleLang,
  onOpenSupport,
  onOpenLegal,
  onSignOut,
}: DashboardViewProps) {
  const c = DASHBOARD_COPY[lang];
  const isRtl = lang === 'ar';

  const [activeTab, setActiveTab] = useState<DashboardTab>('home');
  const [bannerIndex, setBannerIndex] = useState(0);
  const [withdrawalOffset, setWithdrawalOffset] = useState(0);
  const [modalKind, setModalKind] = useState<ModalKind>(null);
  const [paymentTab, setPaymentTab] = useState<'deposit' | 'withdraw' | null>(null);
  const [rouletteOpen, setRouletteOpen] = useState(false);
  const [securityModalOpen, setSecurityModalOpen] = useState(false);
  const [failedBanners, setFailedBanners] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % c.banners.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [c.banners.length]);

  useEffect(() => {
    const rotator = window.setInterval(() => {
      setWithdrawalOffset((prev) => (prev + 1) % SAMPLE_WITHDRAWALS.length);
    }, 4000);
    return () => window.clearInterval(rotator);
  }, []);

  const visibleWithdrawals = [0, 1, 2, 3].map(
    (idx) => SAMPLE_WITHDRAWALS[(withdrawalOffset + idx) % SAMPLE_WITHDRAWALS.length],
  );

  const quickActions: {
    key: Exclude<ModalKind, null> | 'roulette';
    label: string;
    icon: typeof Wallet;
  }[] = [
    { key: 'deposit', label: c.actions.deposit, icon: Wallet },
    { key: 'withdraw', label: c.actions.withdraw, icon: ArrowUpRight },
    {
      key: 'roulette',
      label: lang === 'ar' ? 'عجلة الروليت' : 'Roulette',
      icon: Gift,
    },
    { key: 'team', label: c.actions.team, icon: Users },
  ];

  const navItems: {
    id: DashboardTab;
    label: string;
    icon: typeof Home;
  }[] = [
    { id: 'home', label: c.tabs.home, icon: Home },
    { id: 'quantify', label: c.tabs.quantify, icon: BarChart3 },
    { id: 'invite', label: c.tabs.invite, icon: UserPlus },
    { id: 'me', label: c.tabs.me, icon: User },
  ];

  const currentBanner = c.banners[bannerIndex];

  if (paymentTab) {
    return (
      <DepositPage
        lang={lang}
        initialTab={paymentTab}
        account={session}
        onAccountUpdated={onAccountUpdated}
        onBack={() => setPaymentTab(null)}
      />
    );
  }

  if (rouletteOpen) {
    return (
      <RouletteView
        lang={lang}
        account={session}
        onAccountUpdated={onAccountUpdated}
        onBack={() => setRouletteOpen(false)}
      />
    );
  }

  return (
    <div className="bst-ambient-bg flex min-h-svh flex-col pb-24 lg:pb-12">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#08080A]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="cursor-pointer whitespace-nowrap shrink-0"
          >
            <BrandMark size="sm" orientation="inline" />
          </button>

          {/* Desktop 4-tab inline nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium lg:flex"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 py-1 transition-colors ${
                    active
                      ? 'font-semibold text-[#F0D788] underline decoration-[#D4AF37] decoration-2 underline-offset-8'
                      : 'text-[#A8A397] hover:text-[#F5F1E6]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Header utility actions matching reference screenshot */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setModalKind('app')}
              className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#141419] px-3 text-xs font-semibold text-[#EAE4D5] ring-1 ring-white/10 transition-colors hover:bg-[#1D1B14] hover:ring-[#D4AF37]/40 whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 text-[#E6C96D]" />
              <span>{c.appButton}</span>
            </button>

            <button
              type="button"
              onClick={() => setModalKind('notifications')}
              aria-label={c.modals.notifications.title}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#141419] text-[#EAE4D5] ring-1 ring-white/10 transition-colors hover:bg-[#1D1B14] hover:text-[#F0D788] hover:ring-[#D4AF37]/40"
            >
              <Bell className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[#141419] px-3 text-xs font-semibold text-[#F0D788] ring-1 ring-[#D4AF37]/30 transition-colors hover:bg-[#1E1A11] whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'عربي' : 'EN'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-4 sm:px-6 sm:pt-6">
        {activeTab === 'home' && (
          <div className="space-y-6">
            {/* Hero Carousel + Balance Card (stacked on mobile, side-by-side on desktop) */}
            <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
              {/* Hero Banner Carousel */}
              <div className="relative min-h-[210px] overflow-hidden rounded-[26px] bg-[#111114] ring-1 ring-[#D4AF37]/25 sm:min-h-[240px] lg:col-span-7">
                {!failedBanners[bannerIndex] ? (
                  <img
                    src={currentBanner.image}
                    alt={currentBanner.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedBanners((prev) => ({
                        ...prev,
                        [bannerIndex]: true,
                      }))
                    }
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                      isRtl ? '-scale-x-100' : ''
                    }`}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1C170D] via-[#0B0A08] to-[#17130B]" />
                )}

                <div
                  className={`absolute inset-0 ${
                    isRtl
                      ? 'bg-gradient-to-l from-[#08080A]/92 via-[#08080A]/65 to-transparent'
                      : 'bg-gradient-to-r from-[#08080A]/92 via-[#08080A]/65 to-transparent'
                  }`}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
                  <div className="max-w-[70%] space-y-2 sm:max-w-[65%]">
                    <p
                      dir="ltr"
                      style={{ fontFamily: 'var(--font-display)' }}
                      className="text-xs font-bold tracking-[0.18em] text-[#E6C96D]"
                    >
                      {currentBanner.kicker}
                    </p>
                    <h1 className="text-balance text-xl font-bold leading-snug text-[#F5F1E6] sm:text-2xl">
                      {currentBanner.title}
                    </h1>
                    <p className="text-xs leading-6 text-[#C8C2B4] sm:text-sm">
                      {currentBanner.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-[#E6C96D] sm:text-xs">
                      {currentBanner.chips.map((chip, idx) => (
                        <span key={chip} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span
                              className="text-[#9F9A8E]"
                              aria-hidden="true"
                            >
                              ·
                            </span>
                          )}
                          <span>{chip}</span>
                        </span>
                      ))}
                    </div>

                    {/* Carousel Indicators */}
                    <div className="flex items-center gap-1.5">
                      {c.banners.map((slide, idx) => (
                        <button
                          key={slide.title}
                          type="button"
                          onClick={() => setBannerIndex(idx)}
                          aria-label={`${idx + 1}`}
                          className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                            idx === bannerIndex
                              ? 'w-6 bg-[#E6C96D]'
                              : 'w-2 bg-white/30 hover:bg-white/55'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* VIP0 Balance Card */}
              <div className="bst-balance-card relative flex flex-col justify-between overflow-hidden rounded-[26px] p-6 ring-1 ring-[#D4AF37]/30 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] lg:col-span-5">
                <div
                  className="bst-gold-rim absolute inset-x-0 top-0 h-[2px]"
                  aria-hidden="true"
                />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-[#A8A397]">
                      {lang === 'ar'
                        ? `حساب · VIP${session.vipLevel}`
                        : `Account · VIP${session.vipLevel}`}
                    </p>
                    <p
                      dir="ltr"
                      className={`mt-2 text-3xl font-bold tracking-tight tabular-nums text-[#F5F1E6] sm:text-[38px] ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      {formatCurrency(session.balance, lang)}
                    </p>
                    {session.activePackage && (
                      <p
                        className={`mt-1.5 text-xs font-semibold ${
                          session.activePackage.status === 'expired'
                            ? 'text-[#FCA5A5]'
                            : 'text-[#34D399]'
                        }`}
                      >
                        {session.activePackage.status === 'expired'
                          ? lang === 'ar'
                            ? `انتهت مدة باقة ${session.activePackage.code} — يرجى إعادة الشحن`
                            : `${session.activePackage.code} expired — please recharge`
                          : lang === 'ar'
                            ? `${session.activePackage.code} نشطة · ${session.activePackage.daysClaimed}/${session.activePackage.durationDays} يوم (10% يومياً)`
                            : `${session.activePackage.code} active · ${session.activePackage.daysClaimed}/${session.activePackage.durationDays} days (10%/day)`}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('quantify')}
                    aria-label={c.modals.vip.title}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-[#1E1A0F] text-[#E6C96D] ring-1 ring-[#D4AF37]/35 transition-colors hover:bg-[#272112]"
                  >
                    <Award className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-8 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('quantify')}
                    className="bst-gold-btn inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold tracking-wide"
                  >
                    <Crown className="h-3.5 w-3.5" />
                    <span>VIP{session.vipLevel}</span>
                  </button>

                  {session.activePackage?.status === 'expired' ? (
                    <button
                      type="button"
                      onClick={() => setPaymentTab('deposit')}
                      className="cursor-pointer text-xs font-bold text-[#FCA5A5] underline underline-offset-4"
                    >
                      {lang === 'ar' ? 'إعادة الشحن' : 'Recharge'}
                    </button>
                  ) : (
                    <span
                      dir="ltr"
                      className="truncate text-xs text-[#9F9A8E]"
                    >
                      {session.identifier}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* 4-Column Quick Action Icons */}
            <section className="grid grid-cols-4 gap-3 sm:gap-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.key}
                    type="button"
                    onClick={() => {
                      if (action.key === 'team') setActiveTab('invite');
                      else if (action.key === 'deposit') setPaymentTab('deposit');
                      else if (action.key === 'withdraw') setPaymentTab('withdraw');
                      else if (action.key === 'roulette') setRouletteOpen(true);
                      else setModalKind(action.key);
                    }}
                    className="group flex cursor-pointer flex-col items-center gap-2.5 rounded-2xl py-2 transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#131317] text-[#F0D788] ring-1 ring-[#D4AF37]/25 shadow-[0_10px_24px_-12px_rgba(0,0,0,0.9)] transition-all duration-150 group-hover:bg-[#1E1A11] group-hover:ring-[#D4AF37]/55 sm:h-16 sm:w-16">
                      <Icon className="h-6 w-6" strokeWidth={1.85} />
                    </span>
                    <span className="text-center text-xs font-semibold leading-tight text-[#EAE4D5] sm:text-sm">
                      {action.label}
                    </span>
                  </button>
                );
              })}
            </section>

            {/* App Services Section */}
            <section className="space-y-3.5">
              <h2 className="text-lg font-bold text-[#F5F1E6] sm:text-xl">
                {c.servicesHeading}
              </h2>
              <div className="grid grid-cols-1 gap-3.5">
                <button
                  type="button"
                  onClick={() => setActiveTab('invite')}
                  className="flex cursor-pointer items-center gap-4 rounded-[22px] bg-[#111114] p-5 text-start ring-1 ring-[#D4AF37]/20 transition-all duration-150 hover:bg-[#161519] hover:ring-[#D4AF37]/45"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1D190F] text-[#E6C96D] ring-1 ring-[#D4AF37]/30">
                    <UserPlus className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#F5F1E6]">
                      {c.inviteTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9F9A8E] sm:text-sm">
                      {c.inviteDesc}
                    </p>
                  </div>
                </button>
              </div>
            </section>

            {/* Withdrawal Log Section (matching IMG_2381_f78052f0.jpeg in obsidian & gold) */}
            <section className="space-y-3.5">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold text-[#F5F1E6] sm:text-xl">
                  {c.withdrawalHeading}
                </h2>
              </div>

              <div className="overflow-hidden rounded-[24px] bg-[#111114] ring-1 ring-[#D4AF37]/20">
                <div className="divide-y divide-white/8">
                  {visibleWithdrawals.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-4 py-4 transition-opacity duration-300 sm:px-6"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1C180F] text-sm font-bold text-[#E6C96D] ring-1 ring-[#D4AF37]/30">
                          {item.initial}
                        </span>
                        <div className="min-w-0">
                          <p
                            dir="ltr"
                            className={`truncate text-sm font-bold text-[#F5F1E6] sm:text-[15px] ${
                              isRtl ? 'text-right' : 'text-left'
                            }`}
                          >
                            {item.account}
                          </p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-[#9F9A8E]">
                            <span className="font-semibold text-[#E6C96D]">
                              {item.vipCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {item.payoutType === 'total30'
                                ? lang === 'ar'
                                  ? 'أرباح 30 يوم'
                                  : '30-day total'
                                : lang === 'ar'
                                  ? 'ربح يومي 10%'
                                  : 'Daily 10%'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 font-medium text-[#34D399]">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {c.completedLabel}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 text-end">
                        <p
                          dir="ltr"
                          className="text-sm font-bold tabular-nums text-[#34D399] sm:text-base"
                        >
                          {item.amount}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-[#9F9A8E]">
                          {lang === 'ar' ? 'د.م.' : 'MAD'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'quantify' && (
          <QuantifyView
            lang={lang}
            account={session}
            onAccountUpdated={onAccountUpdated}
            onOpenDeposit={() => setPaymentTab('deposit')}
          />
        )}

        {activeTab === 'invite' && (
          <InviteView
            lang={lang}
            account={session}
            onOpenDeposit={() => setPaymentTab('deposit')}
          />
        )}

        {activeTab === 'me' && (
          <div className="mx-auto max-w-2xl space-y-5">
            <div className="bst-balance-card flex items-center justify-between gap-4 rounded-[26px] p-6 ring-1 ring-[#D4AF37]/30">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#E6C96D]">
                  {c.profileTitle}
                </p>
                <p
                  dir="ltr"
                  className={`mt-1 truncate text-lg font-bold text-[#F5F1E6] ${
                    isRtl ? 'text-right' : 'text-left'
                  }`}
                >
                  {session?.identifier ?? 'BST global'}
                </p>
              </div>
              <span className="bst-gold-btn inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-bold">
                <Crown className="h-3.5 w-3.5" />
                VIP{session.vipLevel}
              </span>
            </div>

            <div className="overflow-hidden rounded-[24px] bg-[#111114] ring-1 ring-[#D4AF37]/20">
              <div className="divide-y divide-white/8">
                <button
                  type="button"
                  onClick={onOpenSupport}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-start transition-colors hover:bg-white/4"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-[#F5F1E6]">
                    <Headphones className="h-5 w-5 text-[#E6C96D]" />
                    <span>{c.profileSupport}</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSecurityModalOpen(true)}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-start transition-colors hover:bg-white/4"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-[#F5F1E6]">
                    <ShieldCheck className="h-5 w-5 text-[#E6C96D]" />
                    <span>
                      {c.profileSecurity}
                      <span className="mt-0.5 block text-xs font-normal text-[#9F9A8E]">
                        {c.profileSecuritySub}
                      </span>
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-start transition-colors hover:bg-white/4"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-[#F5F1E6]">
                    <Lock className="h-5 w-5 text-[#E6C96D]" />
                    {c.profilePrivacy}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-start transition-colors hover:bg-white/4"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-[#F5F1E6]">
                    <ShieldCheck className="h-5 w-5 text-[#E6C96D]" />
                    {c.profileTerms}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onToggleLang}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-start transition-colors hover:bg-white/4"
                >
                  <span className="flex items-center gap-3 text-sm font-semibold text-[#F5F1E6]">
                    <Globe className="h-5 w-5 text-[#E6C96D]" />
                    {c.profileLang}
                  </span>
                  <span className="text-xs font-semibold text-[#E6C96D]">
                    {lang === 'ar' ? 'English' : 'عربي'}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#18181D] text-sm font-bold text-[#FCA5A5] ring-1 ring-[#EF4444]/30 transition-colors hover:bg-[#231414]"
            >
              <LogOut className="h-4 w-4" />
              <span>{c.profileSignOut}</span>
            </button>
          </div>
        )}
      </main>

      {/* Fixed Mobile Bottom Navigation Bar (4 tabs matching reference screenshot) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D4AF37]/20 bg-[#0D0D10]/95 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-4 items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex h-full cursor-pointer flex-col items-center justify-center gap-1 transition-colors ${
                  active ? 'text-[#F0D788]' : 'text-[#8C877B] hover:text-[#EAE4D5]'
                }`}
              >
                <Icon
                  className="h-[21px] w-[21px]"
                  strokeWidth={active ? 2.25 : 1.75}
                />
                <span className="whitespace-nowrap text-[11px] font-semibold">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <DashboardModal
        lang={lang}
        kind={modalKind}
        account={session}
        onAccountUpdated={onAccountUpdated}
        onClose={() => setModalKind(null)}
      />

      <ChangePasswordModal
        lang={lang}
        isOpen={securityModalOpen}
        accountId={session.id}
        onAccountUpdated={onAccountUpdated}
        onClose={() => setSecurityModalOpen(false)}
      />
    </div>
  );
}
```

## File: `src/components/QuantifyView.tsx`

```tsx
import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  Clock,
  Crown,
  Wallet,
} from 'lucide-react';
import type { Lang } from '../data/translations';
import {
  VIP_DAILY_RATE_PERCENT,
  VIP_DURATION_DAYS,
  VIP_PACKAGES,
  formatCurrency,
} from '../data/vipPackages';
import {
  activateVipPackage,
  getAccountById,
  getMsUntilNextMidnight,
  type AccountRecord,
} from '../utils/referralStore';

interface QuantifyViewProps {
  lang: Lang;
  account: AccountRecord;
  onAccountUpdated: (updated: AccountRecord) => void;
  onOpenDeposit: () => void;
}

const COPY = {
  ar: {
    heading: 'باقات VIP والربح اليومي',
    subheading: `مدة كل باقة ${VIP_DURATION_DAYS} يوماً بمعدل عائد ${VIP_DAILY_RATE_PERCENT}% يُضاف فوراً عند الاشتراك ثم تلقائياً كل يوم عند الساعة 12:00 صباحاً. عند انتهاء المدة يلزم إعادة شحن الحساب للتجديد.`,
    currentBalance: 'الرصيد المتاح',
    rechargeBtn: 'شحن الحساب',
    activeTitle: 'الباقة النشطة حالياً',
    expiredTitle: 'انتهت مدة الباقة',
    expiredDesc:
      'لقد اكتملت مدة الـ 30 يوماً الخاصة بباقتك. لإعادة تفعيل الباقة والاستمرار، يرجى إعادة شحن حسابك ثم اختيار الباقة.',
    dailyProfitLabel: 'الربح اليومي',
    daysProgress: 'التقدم',
    dayWord: 'يوم',
    totalEarnedLabel: 'المحصّل من الباقة',
    nextPayoutLabel: 'الدفعة القادمة (12:00 صباحاً)',
    renewBtn: 'إعادة شحن الحساب وتجديد الباقة',
    priceLabel: 'سعر الباقة',
    durationLabel: 'المدة',
    durationValue: `${VIP_DURATION_DAYS} يوماً`,
    dailyRateLabel: 'النسبة اليومية',
    totalReturnLabel: 'إجمالي 30 يوم',
    activateBtn: 'تفعيل الباقة',
    activeBtn: 'نشطة الآن',
    insufficientError: (price: string) =>
      `رصيدك غير كافٍ لتفعيل هذه الباقة (${price}). يرجى شحن حسابك أولاً.`,
    activatedSuccess: (code: string, firstProfit: string) =>
      `تم تفعيل باقة ${code} وإضافة ربح اليوم الأول (${firstProfit}) فوراً إلى رصيدك. تُضاف الدفعات التالية تلقائياً كل يوم الساعة 12:00 صباحاً.`,
  },
  en: {
    heading: 'VIP Packages & Daily Yield',
    subheading: `Each package runs for ${VIP_DURATION_DAYS} days at ${VIP_DAILY_RATE_PERCENT}% daily — credited immediately upon activation and automatically every day at 12:00 AM. Once the term ends, recharge to renew.`,
    currentBalance: 'Available Balance',
    rechargeBtn: 'Recharge Account',
    activeTitle: 'Active Package',
    expiredTitle: 'Package Expired',
    expiredDesc:
      'Your 30-day package term has ended. Please recharge your account to activate or renew a VIP package.',
    dailyProfitLabel: 'Daily Yield',
    daysProgress: 'Progress',
    dayWord: 'days',
    totalEarnedLabel: 'Earned So Far',
    nextPayoutLabel: 'Next payout (12:00 AM)',
    renewBtn: 'Recharge & Renew',
    priceLabel: 'Package Price',
    durationLabel: 'Duration',
    durationValue: `${VIP_DURATION_DAYS} days`,
    dailyRateLabel: 'Daily Rate',
    totalReturnLabel: '30-Day Total',
    activateBtn: 'Activate Package',
    activeBtn: 'Active',
    insufficientError: (price: string) =>
      `Insufficient balance for this package (${price}). Please recharge first.`,
    activatedSuccess: (code: string, firstProfit: string) =>
      `${code} activated and Day 1 profit (${firstProfit}) added immediately. Future payouts credit automatically every day at 12:00 AM.`,
  },
} as const;

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

export function QuantifyView({
  lang,
  account,
  onAccountUpdated,
  onOpenDeposit,
}: QuantifyViewProps) {
  const c = COPY[lang];
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [msToMidnight, setMsToMidnight] = useState<number>(() =>
    getMsUntilNextMidnight(),
  );

  const activePkg = account.activePackage;
  const isExpired = activePkg?.status === 'expired';
  const progressPercent = activePkg
    ? Math.min(100, Math.round((activePkg.daysClaimed / activePkg.durationDays) * 100))
    : 0;

  useEffect(() => {
    if (!activePkg || isExpired) return;
    let lastDay = new Date().toDateString();
    const interval = window.setInterval(() => {
      const now = new Date();
      setMsToMidnight(getMsUntilNextMidnight(now));
      const currentDay = now.toDateString();
      if (currentDay !== lastDay) {
        lastDay = currentDay;
        const refreshed = getAccountById(account.id);
        if (refreshed) onAccountUpdated(refreshed);
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [account.id, activePkg, isExpired, onAccountUpdated]);

  const handleActivate = (level: number, price: number, code: string) => {
    setFeedback(null);
    const result = activateVipPackage(account.id, level);
    if (!result.ok) {
      if (result.errorKey === 'insufficientBalance') {
        setFeedback({
          type: 'error',
          text: c.insufficientError(formatCurrency(price, lang)),
        });
      }
      return;
    }
    onAccountUpdated(result.account);
    setFeedback({
      type: 'success',
      text: c.activatedSuccess(code, formatCurrency(result.firstProfit, lang)),
    });
  };

  return (
    <div className="space-y-6">
      {/* Header + Balance Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold text-[#F5F1E6] sm:text-[28px]">
            {c.heading}
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-[#9F9A8E]">
            {c.subheading}
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-[#111114] px-4 py-3 ring-1 ring-[#D4AF37]/25">
          <div>
            <p className="text-[11px] font-medium text-[#9F9A8E]">
              {c.currentBalance}
            </p>
            <p
              dir="ltr"
              className="text-lg font-bold tabular-nums text-[#F0D788]"
            >
              {formatCurrency(account.balance, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenDeposit}
            className="bst-gold-btn flex h-10 cursor-pointer items-center gap-1.5 rounded-xl px-4 text-xs font-bold whitespace-nowrap"
          >
            <Wallet className="h-3.5 w-3.5" />
            <span>{c.rechargeBtn}</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium ring-1 ${
            feedback.type === 'error'
              ? 'bg-[#2A1414] text-[#FCA5A5] ring-[#EF4444]/35'
              : 'bg-[#1D190E] text-[#F0D788] ring-[#D4AF37]/40'
          }`}
        >
          {feedback.type === 'error' ? (
            <AlertCircle className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Active / Expired Package Status Card */}
      {activePkg && (
        <div
          className={`overflow-hidden rounded-[26px] p-5 ring-1 sm:p-6 ${
            isExpired
              ? 'bg-[#1B1212] ring-[#EF4444]/40'
              : 'bst-balance-card ring-[#D4AF37]/40'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {isExpired ? (
                  <AlertCircle className="h-5 w-5 text-[#FCA5A5]" />
                ) : (
                  <Crown className="h-5 w-5 text-[#E6C96D]" />
                )}
                <h2 className="text-lg font-bold text-[#F5F1E6]">
                  {isExpired ? c.expiredTitle : c.activeTitle} · {activePkg.code}
                </h2>
              </div>
              {isExpired && (
                <p className="max-w-xl text-sm leading-6 text-[#FCA5A5]/90">
                  {c.expiredDesc}
                </p>
              )}
            </div>

            {isExpired ? (
              <button
                type="button"
                onClick={onOpenDeposit}
                className="bst-gold-btn h-11 cursor-pointer rounded-xl px-5 text-sm font-bold whitespace-nowrap"
              >
                {c.renewBtn}
              </button>
            ) : (
              <div className="rounded-xl bg-[#0C0C0F]/80 px-4 py-2.5 text-end ring-1 ring-[#D4AF37]/30">
                <p className="flex items-center justify-end gap-1.5 text-[11px] font-medium text-[#A8A397]">
                  <Clock className="h-3.5 w-3.5 text-[#E6C96D]" />
                  <span>{c.nextPayoutLabel}</span>
                </p>
                <p
                  dir="ltr"
                  className="mt-0.5 text-base font-bold tabular-nums text-[#F0D788]"
                >
                  {formatCountdown(msToMidnight)}
                </p>
              </div>
            )}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
            <div>
              <p className="text-[11px] text-[#9F9A8E]">{c.dailyProfitLabel}</p>
              <p
                dir="ltr"
                className="mt-1 text-base font-bold tabular-nums text-[#34D399]"
              >
                +{formatCurrency(activePkg.dailyProfit, lang)}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#9F9A8E]">{c.daysProgress}</p>
              <p className="mt-1 text-base font-bold tabular-nums text-[#F5F1E6]">
                {activePkg.daysClaimed} / {activePkg.durationDays} {c.dayWord}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#9F9A8E]">{c.totalEarnedLabel}</p>
              <p
                dir="ltr"
                className="mt-1 text-base font-bold tabular-nums text-[#F0D788]"
              >
                {formatCurrency(activePkg.totalEarnedFromPackage, lang)}
              </p>
            </div>
          </div>

          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isExpired
                  ? 'bg-[#EF4444]'
                  : 'bg-gradient-to-r from-[#F0D788] to-[#C8A133]'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* VIP1 to VIP8 Packages Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {VIP_PACKAGES.map((pkg) => {
          const isCurrentActive =
            activePkg?.status === 'active' && activePkg.level === pkg.level;
          return (
            <div
              key={pkg.code}
              className={`flex flex-col justify-between rounded-[24px] p-5 ring-1 transition-all duration-150 ${
                isCurrentActive
                  ? 'bst-balance-card ring-[#D4AF37]/60'
                  : 'bg-[#111114] ring-[#D4AF37]/20 hover:ring-[#D4AF37]/45'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-lg font-bold text-[#F0D788]">
                    <Crown className="h-4 w-4" />
                    {pkg.code}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9F9A8E]">
                    <CalendarClock className="h-3.5 w-3.5 text-[#E6C96D]" />
                    {c.durationValue}
                  </span>
                </div>

                <p
                  dir="ltr"
                  className="mt-4 text-3xl font-bold tabular-nums text-[#F5F1E6]"
                >
                  {formatCurrency(pkg.price, lang)}
                </p>

                <dl className="mt-4 space-y-2 border-t border-white/8 pt-4 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#9F9A8E]">{c.dailyRateLabel}</dt>
                    <dd className="font-bold tabular-nums text-[#34D399]">
                      {pkg.dailyRatePercent}%
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#9F9A8E]">{c.dailyProfitLabel}</dt>
                    <dd
                      dir="ltr"
                      className="font-bold tabular-nums text-[#F0D788]"
                    >
                      {formatCurrency(pkg.dailyProfit, lang)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#9F9A8E]">{c.totalReturnLabel}</dt>
                    <dd
                      dir="ltr"
                      className="font-bold tabular-nums text-[#EAE4D5]"
                    >
                      {formatCurrency(pkg.totalProfit, lang)}
                    </dd>
                  </div>
                </dl>
              </div>

              <button
                type="button"
                disabled={isCurrentActive}
                onClick={() => handleActivate(pkg.level, pkg.price, pkg.code)}
                className={`mt-5 h-11 w-full cursor-pointer rounded-xl text-sm font-bold transition-all disabled:cursor-default ${
                  isCurrentActive
                    ? 'bg-[#1D190E] text-[#F0D788] ring-1 ring-[#D4AF37]/50'
                    : 'bst-gold-btn'
                }`}
              >
                {isCurrentActive ? c.activeBtn : c.activateBtn}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

## File: `src/components/InviteView.tsx`

```tsx
import { useMemo, useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { Lang } from '../data/translations';
import { formatCurrency } from '../data/vipPackages';
import {
  buildInviteUrl,
  getTeamStats,
  maskIdentifier,
  type AccountRecord,
} from '../utils/referralStore';

interface InviteViewProps {
  lang: Lang;
  account: AccountRecord;
  onOpenDeposit: () => void;
}

const COPY = {
  ar: {
    heading: 'كوّن فريقاً، واحصل على مكافآت كبيرة',
    badge: 'ادعُ الأصدقاء',
    myCodeLabel: 'رمز الدعوة الخاص بي',
    linkLabel: 'رابط الدعوة',
    copyBtn: 'نسخ',
    copiedBtn: 'تم النسخ',
    shareWith: 'شارك مع',
    shareToast: 'تم نسخ رسالة الدعوة والرابط للمشاركة عبر',
    viewTeamBtn: 'عرض الفريق',
    tabDeposit: 'إيداع',
    tabRewards: 'مكافآت إيداع الفريق',
    rebateTitle: 'اربح عمولة عند إيداع أصدقائك المدعوين:',
    rebateSub: 'استرداد من مبلغ الإيداع',
    totalCommissionLabel: 'إجمالي عمولة الإحالة المكتسبة',
    totalNote: 'إجمالي العمولة عبر المستويات الثلاثة: 15% (12% + 2% + 1%)',
    localNotice: '',
    depositCta: 'إيداع الآن',
    noRewards: 'لا توجد مكافآت بعد. عندما يودع أحد أعضاء فريقك ستظهر حصتك هنا تلقائياً.',
    levelLabel: 'المستوى',
    depositLabel: 'الإيداع',
    rewardLabel: 'عمولتك',
    teamModalTitle: 'أعضاء فريقي',
    teamEmpty: 'لا يوجد أعضاء في هذا المستوى بعد.',
    membersCount: 'عضو',
    close: 'إغلاق',
    shareMessage: (code: string, url: string) =>
      `انضم إليّ في منصة BST global باستخدام رمز الدعوة ${code} عبر الرابط:\n${url}`,
  },
  en: {
    heading: 'Build Your Team & Earn Big Rewards',
    badge: 'Invite Friends',
    myCodeLabel: 'My Invitation Code',
    linkLabel: 'Invitation Link',
    copyBtn: 'Copy',
    copiedBtn: 'Copied',
    shareWith: 'Share with',
    shareToast: 'Invite message & link copied to share on',
    viewTeamBtn: 'View Team',
    tabDeposit: 'Deposit',
    tabRewards: 'Team Deposit Rewards',
    rebateTitle: 'Earn commission when your invited friends deposit:',
    rebateSub: 'Deposit commission',
    totalCommissionLabel: 'Total Referral Commission Earned',
    totalNote: 'Combined commission across 3 levels: 15% (12% + 2% + 1%)',
    localNotice: '',
    depositCta: 'Deposit Now',
    noRewards: 'No rewards yet. When someone in your team deposits, your share appears here automatically.',
    levelLabel: 'Level',
    depositLabel: 'Deposit',
    rewardLabel: 'Your share',
    teamModalTitle: 'My Team Members',
    teamEmpty: 'No members in this level yet.',
    membersCount: 'members',
    close: 'Close',
    shareMessage: (code: string, url: string) =>
      `Join me on BST global using invitation code ${code} via:\n${url}`,
  },
} as const;

export function InviteView({ lang, account, onOpenDeposit }: InviteViewProps) {
  const c = COPY[lang];
  const isRtl = lang === 'ar';

  const [copiedTarget, setCopiedTarget] = useState<'code' | 'link' | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [subTab, setSubTab] = useState<'rates' | 'rewards'>('rates');
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [teamLevel, setTeamLevel] = useState<1 | 2 | 3>(1);

  const inviteUrl = buildInviteUrl(account.inviteCode);
  const stats = useMemo(
    () => getTeamStats(account.inviteCode),
    [account.inviteCode, account.totalCommission],
  );

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback ignored inside restricted iframes
    }
  };

  const handleCopy = async (value: string, target: 'code' | 'link') => {
    await copyText(value);
    setCopiedTarget(target);
    window.setTimeout(() => setCopiedTarget(null), 1800);
  };

  const handleShare = async (channelName: string) => {
    const text = c.shareMessage(account.inviteCode, inviteUrl);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'BST global', text, url: inviteUrl });
        return;
      } catch {
        // User canceled or iframe blocked share — fall back to copy
      }
    }
    await copyText(text);
    setShareFeedback(`${c.shareToast} ${channelName}`);
    window.setTimeout(() => setShareFeedback(null), 2600);
  };

  const shareChannels = [
    { name: 'X', icon: MessageCircle },
    { name: 'Facebook', icon: Users },
    { name: 'Telegram', icon: Send },
    { name: 'LinkedIn', icon: Briefcase },
    { name: 'Line', icon: MessageSquare },
    { name: 'WhatsApp', icon: Phone },
  ];

  const tiers = [
    { code: 'L1', percent: '12%', count: stats.l1.length },
    { code: 'L2', percent: '2%', count: stats.l2.length },
    { code: 'L3', percent: '1%', count: stats.l3.length },
  ];

  const activeLevelMembers =
    teamLevel === 1 ? stats.l1 : teamLevel === 2 ? stats.l2 : stats.l3;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Top Headline + Kicker matching IMG_2383_9e17421a.png */}
      <div className="space-y-3">
        <h1 className="text-balance text-2xl font-bold leading-snug text-[#F5F1E6] sm:text-[30px]">
          {c.heading}
        </h1>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1C180E] px-4 py-1.5 text-sm font-bold text-[#F0D788] ring-1 ring-[#D4AF37]/35">
          <Sparkles className="h-4 w-4 text-[#E6C96D]" />
          <span>{c.badge}</span>
        </div>
      </div>

      {/* Main Obsidian Referral Card */}
      <div className="overflow-hidden rounded-[26px] bg-[#111114] p-4 ring-1 ring-[#D4AF37]/25 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.92)] sm:p-6 space-y-5">
        {/* Highlighted Personal Code Block */}
        <div className="bst-balance-card flex items-center justify-between gap-4 rounded-[22px] p-5 ring-1 ring-[#D4AF37]/35">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#A8A397] sm:text-sm">
              {c.myCodeLabel}
            </p>
            <p
              dir="ltr"
              className={`mt-1.5 text-3xl font-bold tracking-[0.08em] tabular-nums text-[#F5F1E6] sm:text-[40px] ${
                isRtl ? 'text-right' : 'text-left'
              }`}
            >
              {account.inviteCode}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleCopy(account.inviteCode, 'code')}
            className="bst-gold-btn flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-5 text-sm font-bold whitespace-nowrap"
          >
            {copiedTarget === 'code' ? (
              <Check className="h-4 w-4" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
            <span>{copiedTarget === 'code' ? c.copiedBtn : c.copyBtn}</span>
          </button>
        </div>

        {/* Invitation Link Row */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-[#A8A397]">{c.linkLabel}</p>
          <div className="flex items-center gap-2 rounded-full bg-[#0A0A0D] p-1.5 ring-1 ring-white/10">
            <span
              dir="ltr"
              className="min-w-0 flex-1 truncate px-3 text-xs text-[#C8C2B4] sm:text-sm"
            >
              {inviteUrl}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(inviteUrl, 'link')}
              className="flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#1C1A13] px-5 text-sm font-bold text-[#F0D788] ring-1 ring-[#D4AF37]/40 whitespace-nowrap transition-colors hover:bg-[#262115]"
            >
              {copiedTarget === 'link' ? (
                <Check className="h-4 w-4" />
              ) : null}
              <span>{copiedTarget === 'link' ? c.copiedBtn : c.copyBtn}</span>
            </button>
          </div>
        </div>

        {/* Share Channels */}
        <div className="space-y-3">
          <p className="text-sm font-bold text-[#F5F1E6]">{c.shareWith}</p>
          <div className="grid grid-cols-6 gap-2">
            {shareChannels.map((ch) => {
              const Icon = ch.icon;
              return (
                <button
                  key={ch.name}
                  type="button"
                  onClick={() => handleShare(ch.name)}
                  className="group flex cursor-pointer flex-col items-center gap-1.5 focus-visible:outline-none"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B0B0E] text-[#E6C96D] ring-1 ring-[#D4AF37]/25 transition-all group-hover:bg-[#1E190E] group-hover:ring-[#D4AF37]/55 sm:h-12 sm:w-12">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <span className="max-w-full truncate text-[10px] font-medium text-[#A8A397] sm:text-[11px]">
                    {ch.name}
                  </span>
                </button>
              );
            })}
          </div>
          {shareFeedback && (
            <p
              role="status"
              className="rounded-xl bg-[#1D190E] px-3.5 py-2 text-center text-xs font-medium text-[#F0D788] ring-1 ring-[#D4AF37]/35"
            >
              {shareFeedback}
            </p>
          )}
        </div>

        {/* Full-Width View Team Button */}
        <button
          type="button"
          onClick={() => setTeamModalOpen(true)}
          className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#09090B] text-base font-bold text-[#F5F1E6] ring-1 ring-[#D4AF37]/35 transition-colors hover:bg-[#18150D] hover:text-[#F0D788]"
        >
          <Users className="h-5 w-5 text-[#E6C96D]" />
          <span>
            {c.viewTeamBtn} ({stats.totalMembers})
          </span>
        </button>
      </div>

      {/* Segmented Toggle: Deposit vs Team Deposit Rewards */}
      <div className="grid grid-cols-2 rounded-full bg-[#0C0C10] p-1 ring-1 ring-white/10">
        <button
          type="button"
          onClick={() => setSubTab('rates')}
          className={`min-h-[44px] cursor-pointer rounded-full px-3 text-sm font-bold whitespace-nowrap transition-all ${
            subTab === 'rates'
              ? 'bst-gold-btn'
              : 'text-[#9F9A8E] hover:text-[#F5F1E6]'
          }`}
        >
          {c.tabDeposit}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('rewards')}
          className={`min-h-[44px] cursor-pointer rounded-full px-3 text-sm font-bold whitespace-nowrap transition-all ${
            subTab === 'rewards'
              ? 'bst-gold-btn'
              : 'text-[#9F9A8E] hover:text-[#F5F1E6]'
          }`}
        >
          {c.tabRewards}
        </button>
      </div>

      {/* Commission Tiers Card OR Team Rewards History */}
      {subTab === 'rates' ? (
        <div className="space-y-4 rounded-[26px] bg-[#111114] p-5 ring-1 ring-[#D4AF37]/20">
          <p className="text-sm font-bold text-[#F5F1E6] sm:text-base">
            {c.rebateTitle}
          </p>

          <div className="grid grid-cols-3 gap-3">
            {tiers.map((tier) => (
              <div
                key={tier.code}
                className="flex flex-col items-center gap-2.5 rounded-[20px] bg-[#0B0B0E] px-2 py-4 text-center ring-1 ring-[#D4AF37]/20"
              >
                <span
                  dir="ltr"
                  className="inline-flex h-7 items-center justify-center rounded-full bg-[#1C180F] px-3.5 text-xs font-bold text-[#F0D788] ring-1 ring-[#D4AF37]/40"
                >
                  {tier.code}
                </span>
                <span
                  dir="ltr"
                  className="text-xl font-bold tabular-nums text-[#34D399] sm:text-2xl"
                >
                  {tier.percent}
                </span>
                <span className="text-[11px] leading-tight text-[#9F9A8E] sm:text-xs">
                  {c.rebateSub}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
            <p className="text-xs font-semibold text-[#E6C96D]">
              {c.totalNote}
            </p>
            <button
              type="button"
              onClick={onOpenDeposit}
              className="h-9 cursor-pointer rounded-full bg-[#1C180F] px-4 text-xs font-bold text-[#F0D788] ring-1 ring-[#D4AF37]/40 transition-colors hover:bg-[#262013]"
            >
              {c.depositCta}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4 rounded-[26px] bg-[#111114] p-5 ring-1 ring-[#D4AF37]/20">
          <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
            <span className="text-sm font-medium text-[#A8A397]">
              {c.totalCommissionLabel}
            </span>
            <span
              dir="ltr"
              className="text-2xl font-bold tabular-nums text-[#34D399]"
            >
              +{formatCurrency(account.totalCommission, lang)}
            </span>
          </div>

          {stats.rewards.length === 0 ? (
            <p className="py-6 text-center text-sm leading-7 text-[#9F9A8E]">
              {c.noRewards}
            </p>
          ) : (
            <div className="divide-y divide-white/8">
              {stats.rewards.map((rew) => (
                <div
                  key={rew.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p
                      dir="ltr"
                      className={`truncate text-sm font-bold text-[#F5F1E6] ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
                    >
                      {rew.sourceIdentifier}
                    </p>
                    <p className="mt-0.5 text-xs text-[#9F9A8E]">
                      {c.levelLabel} L{rew.level} · {c.depositLabel}{' '}
                      {formatCurrency(rew.depositAmount, lang)} ({rew.ratePercent}%)
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className="shrink-0 text-sm font-bold tabular-nums text-[#34D399]"
                  >
                    +{formatCurrency(rew.rewardAmount, lang)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Team Members Modal */}
      {teamModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={() => setTeamModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-[24px] bg-[#111114] ring-1 ring-[#D4AF37]/30 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]"
          >
            <div className="bst-gold-rim h-[2px] w-full" aria-hidden="true" />
            <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
              <h2 className="text-lg font-bold text-[#F5F1E6]">
                {c.teamModalTitle} ({stats.totalMembers})
              </h2>
              <button
                type="button"
                onClick={() => setTeamModalOpen(false)}
                aria-label={c.close}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#9F9A8E] hover:bg-white/6 hover:text-[#F5F1E6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#0A0A0D] p-1">
                {([1, 2, 3] as const).map((lvl) => {
                  const count =
                    lvl === 1
                      ? stats.l1.length
                      : lvl === 2
                        ? stats.l2.length
                        : stats.l3.length;
                  const active = teamLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setTeamLevel(lvl)}
                      className={`h-10 cursor-pointer rounded-xl text-xs font-bold transition-colors ${
                        active
                          ? 'bst-gold-btn'
                          : 'text-[#9F9A8E] hover:text-[#F5F1E6]'
                      }`}
                    >
                      L{lvl} ({count})
                    </button>
                  );
                })}
              </div>

              {activeLevelMembers.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#9F9A8E]">
                  {c.teamEmpty}
                </p>
              ) : (
                <div className="max-h-64 divide-y divide-white/8 overflow-y-auto">
                  {activeLevelMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <p
                          dir="ltr"
                          className={`truncate text-sm font-bold text-[#F5F1E6] ${
                            isRtl ? 'text-right' : 'text-left'
                          }`}
                        >
                          {maskIdentifier(member.identifier)}
                        </p>
                        <p className="text-xs tabular-nums text-[#9F9A8E]">
                          #{member.inviteCode}
                        </p>
                      </div>
                      <span
                        dir="ltr"
                        className="shrink-0 text-sm font-bold tabular-nums text-[#F0D788]"
                      >
                        {formatCurrency(member.totalDeposited, lang)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
```

## File: `src/components/DepositPage.tsx`

```tsx
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Landmark,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import type { Lang } from '../data/translations';
import { VIP_PACKAGES, formatCurrency } from '../data/vipPackages';
import {
  loadOrders,
  recordDemoDeposit,
  recordDemoWithdrawal,
  saveOrder,
  type AccountRecord,
  type DepositOrderRecord,
} from '../utils/referralStore';
import { BrandMark } from './BrandMark';
import { TELEGRAM_GROUP_URL } from './SupportWidget';

interface DepositPageProps {
  lang: Lang;
  initialTab?: 'deposit' | 'withdraw';
  account: AccountRecord;
  onAccountUpdated: (updated: AccountRecord) => void;
  onBack: () => void;
}

const PAYMENT_ACCOUNT_NUMBER = '230780456129843001245678';
const MIN_DEPOSIT = 100;
const MAX_DEPOSIT = 50000;
const WITHDRAW_AMOUNTS = [50, 100, 200, 400, 750, 1000, 2000] as const;
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.pdf'];

const COPY = {
  ar: {
    pageDepositTitle: 'الإيداع',
    pageWithdrawTitle: 'سحب الأموال',
    tabDeposit: 'الإيداع',
    tabWithdraw: 'سحب الأموال',
    methodTitle: 'تحويل بنكي · CIH Bank',
    timerText: (time: string) =>
      `قم بتحويل الأموال في غضون ${time} دقيقة قبل إنشاء طلب باستخدام تفاصيل الدفع المقدمة أدناه.`,
    paymentAccountLabel: 'رقم RIB للدفع (CIH Bank):',
    copy: 'نسخ',
    copied: 'تم النسخ',
    amountLabel: 'المبلغ (الحد الأدنى 100.00 د.م. / الحد الأقصى 50,000.00 د.م.)',
    ribLabel: 'الرقم الكامل لحسابك البنكي / RIB:',
    ribPlaceholder: 'أدخل رقم RIB الخاص بك',
    receiptLabel: 'من فضلك أرفق صورة-الشاشة لوصل الدفع من تطبيق CIH Bank مع الوقت الصحيح:',
    receiptHint: '(.jpg, .jpeg, .png, .pdf · الحجم الأقصى للملف هو 20 ميغا بايت)',
    txIdLabel: 'رقم العملية (Identifiant de la transaction):',
    txIdPlaceholder: 'أدخل رمز العملية',
    submitDeposit: 'إنشاء وتأكيد طلب الإيداع',
    submitWithdraw: 'تأكيد طلب السحب',
    withdrawAmountLabel: 'اختر مبلغ السحب (الحد الأدنى 50 د.م.):',
    withdrawAccountLabel: 'رقم حسابك البنكي / RIB (CIH Bank) لاستلام الأموال:',
    withdrawBalanceLabel: 'الرصيد المتاح للسحب:',
    recentTitle: 'آخر الطلبات (محلي)',
    errRange: 'يجب أن يكون المبلغ بين 100.00 د.م. و 50,000.00 د.م.',
    errWithdrawAmount:
      'يرجى اختيار أحد مبالغ السحب المتاحة: 50، 100، 200، 400، 750، 1000، أو 2000 د.م.',
    errRib: 'يرجى إدخال الرقم الكامل لحسابك البنكي / RIB (6 أرقام أو أحرف على الأقل).',
    errTxId: 'يرجى إدخال رقم العملية (Identifiant de la transaction).',
    errFileType: 'صيغة الملف غير مدعومة. الصيغ المسموحة: jpg, jpeg, png, pdf.',
    errFileSize: 'حجم الملف يتجاوز الحد الأقصى المسموح (20 ميغا بايت).',
    errReceipt: 'يرجى إرفاق صورة وصل الدفع أولاً.',
    errBalance: 'رصيدك غير كافٍ لإتمام عملية السحب.',
    previewBanner: '',
    successWithdraw: (amt: string) => `تم تسجيل طلب سحب ${amt} وخصمه من رصيدك.`,
    depositSupportTitle: 'تأخر وصول الإيداع؟',
    depositSupportText:
      'إذا لم يصل الإيداع الخاص بك، تواصل مع مدير التيليجرام. لا تنسَ الاحتفاظ بوصل الدفع.',
    depositSupportBtn: 'تواصل مع مدير التيليجرام',
    close: 'إغلاق',
  },
  en: {
    pageDepositTitle: 'Deposit',
    pageWithdrawTitle: 'Withdraw Funds',
    tabDeposit: 'Deposit',
    tabWithdraw: 'Withdraw Funds',
    methodTitle: 'Bank Transfer · CIH Bank',
    timerText: (time: string) =>
      `Transfer the funds within ${time} minutes before submitting your request using the payment details below.`,
    paymentAccountLabel: 'Payment RIB number (CIH Bank):',
    copy: 'Copy',
    copied: 'Copied',
    amountLabel: 'Amount (Min 100.00 MAD / Max 50,000.00 MAD)',
    ribLabel: 'Your full bank / RIB account number:',
    ribPlaceholder: 'Enter your RIB number',
    receiptLabel: 'Please attach a screenshot of your CIH Bank payment receipt showing the exact time:',
    receiptHint: '(.jpg, .jpeg, .png, .pdf · Max file size 20 MB)',
    txIdLabel: 'Transaction ID (Identifiant de la transaction):',
    txIdPlaceholder: 'Enter transaction ID',
    submitDeposit: 'Submit Deposit Request',
    submitWithdraw: 'Confirm Withdrawal',
    withdrawAmountLabel: 'Select withdrawal amount (Min 50 MAD):',
    withdrawAccountLabel: 'Your bank / RIB account number (CIH Bank):',
    withdrawBalanceLabel: 'Available balance:',
    recentTitle: 'Recent Requests (Local)',
    errRange: 'Amount must be between 100.00 MAD and 50,000.00 MAD.',
    errWithdrawAmount:
      'Please choose an available withdrawal amount: 50, 100, 200, 400, 750, 1000, or 2000 MAD.',
    errRib: 'Please enter your bank / RIB account number (at least 6 characters).',
    errTxId: 'Please enter the transaction ID.',
    errFileType: 'Unsupported file format. Allowed: jpg, jpeg, png, pdf.',
    errFileSize: 'File exceeds the 20 MB maximum size limit.',
    errReceipt: 'Please attach a payment receipt screenshot first.',
    errBalance: 'Insufficient balance for this withdrawal.',
    previewBanner: '',
    successWithdraw: (amt: string) => `Withdrawal request for ${amt} has been recorded.`,
    depositSupportTitle: 'Deposit not received?',
    depositSupportText:
      'If your deposit has not arrived, contact the Telegram manager. Do not forget to keep your payment receipt.',
    depositSupportBtn: 'Contact Telegram Manager',
    close: 'Close',
  },
} as const;

export function DepositPage({
  lang,
  initialTab = 'deposit',
  account,
  onAccountUpdated,
  onBack,
}: DepositPageProps) {
  const c = COPY[lang];
  const isRtl = lang === 'ar';

  const [tab, setTab] = useState<'deposit' | 'withdraw'>(initialTab);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const [amount, setAmount] = useState('400.00');
  const [ribNumber, setRibNumber] = useState('');
  const [txId, setTxId] = useState('');
  const [receiptFile, setReceiptFile] = useState<{
    name: string;
    previewUrl: string | null;
  } | null>(null);

  const [withdrawAmount, setWithdrawAmount] = useState<number>(WITHDRAW_AMOUNTS[0]);
  const [withdrawAccount, setWithdrawAccount] = useState('');

  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);
  const [orders, setOrders] = useState<DepositOrderRecord[]>(() =>
    loadOrders(account.id),
  );

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (tab !== 'deposit') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [tab]);

  useEffect(() => {
    return () => {
      if (receiptFile?.previewUrl) {
        URL.revokeObjectURL(receiptFile.previewUrl);
      }
    };
  }, [receiptFile]);

  const formattedTimer = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(
    secondsLeft % 60,
  ).padStart(2, '0')}`;

  const handleCopyPaymentNumber = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_ACCOUNT_NUMBER);
    } catch {
      // Fallback ignored inside restricted iframes
    }
    setCopiedAccount(true);
    window.setTimeout(() => setCopiedAccount(false), 1800);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFeedback(null);
    const file = event.target.files?.[0];
    if (!file) return;

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setFeedback({ type: 'error', text: c.errFileType });
      event.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setFeedback({ type: 'error', text: c.errFileSize });
      event.target.value = '';
      return;
    }

    if (receiptFile?.previewUrl) {
      URL.revokeObjectURL(receiptFile.previewUrl);
    }

    const previewUrl = file.type.startsWith('image/')
      ? URL.createObjectURL(file)
      : null;

    setReceiptFile({ name: file.name, previewUrl });
  };

  const removeReceipt = () => {
    if (receiptFile?.previewUrl) {
      URL.revokeObjectURL(receiptFile.previewUrl);
    }
    setReceiptFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDepositSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    const numeric = Number(amount);
    if (!Number.isFinite(numeric) || numeric < MIN_DEPOSIT || numeric > MAX_DEPOSIT) {
      setFeedback({ type: 'error', text: c.errRange });
      return;
    }
    if (ribNumber.trim().length < 6) {
      setFeedback({ type: 'error', text: c.errRib });
      return;
    }
    if (!receiptFile) {
      setFeedback({ type: 'error', text: c.errReceipt });
      return;
    }
    if (txId.trim().length < 4) {
      setFeedback({ type: 'error', text: c.errTxId });
      return;
    }

    const { updatedAccount, distributedRewards } = recordDemoDeposit(
      account.id,
      numeric,
    );
    if (!updatedAccount) return;

    const newOrder: DepositOrderRecord = {
      id: `ORD-${String(Date.now()).slice(-6)}`,
      accountId: account.id,
      type: 'deposit',
      amount: numeric,
      bankAccount: ribNumber.trim(),
      transactionId: txId.trim(),
      receiptName: receiptFile.name,
      status: 'completed',
      createdAt: new Date().toISOString(),
    };
    saveOrder(newOrder);
    setOrders(loadOrders(account.id));
    onAccountUpdated(updatedAccount);
    setSecondsLeft(10 * 60);
    setTxId('');
    removeReceipt();

    const rewardTotal = distributedRewards.reduce(
      (sum, r) => sum + r.rewardAmount,
      0,
    );
    const rewardNote =
      distributedRewards.length > 0
        ? lang === 'ar'
          ? ` وتم توزيع عمولة إحالة بقيمة ${formatCurrency(rewardTotal, lang)}.`
          : ` Distributed ${formatCurrency(rewardTotal, lang)} in referral commissions.`
        : '';

    setFeedback({
      type: 'success',
      text:
        lang === 'ar'
          ? `تم تسجيل طلب الإيداع (${newOrder.id}) بقيمة ${formatCurrency(numeric, lang)} وإضافته لرصيدك.${rewardNote}`
          : `Deposit request (${newOrder.id}) for ${formatCurrency(numeric, lang)} added to your balance.${rewardNote}`,
    });
  };

  const handleWithdrawSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    const numeric = Number(withdrawAmount);
    if (!WITHDRAW_AMOUNTS.includes(numeric as (typeof WITHDRAW_AMOUNTS)[number])) {
      setFeedback({ type: 'error', text: c.errWithdrawAmount });
      return;
    }
    if (withdrawAccount.trim().length < 6) {
      setFeedback({ type: 'error', text: c.errRib });
      return;
    }

    const result = recordDemoWithdrawal(account.id, numeric);
    if (!result.ok) {
      setFeedback({ type: 'error', text: c.errBalance });
      return;
    }

    const newOrder: DepositOrderRecord = {
      id: `WDR-${String(Date.now()).slice(-6)}`,
      accountId: account.id,
      type: 'withdraw',
      amount: numeric,
      bankAccount: withdrawAccount.trim(),
      transactionId: '-',
      status: 'completed',
      createdAt: new Date().toISOString(),
    };
    saveOrder(newOrder);
    setOrders(loadOrders(account.id));
    onAccountUpdated(result.account);
    setFeedback({
      type: 'success',
      text: c.successWithdraw(formatCurrency(numeric, lang)),
    });
  };

  return (
    <div className="bst-ambient-bg min-h-svh pb-12">
      {/* Top Bar matching reference screenshot header in obsidian & gold */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/20 bg-[#0B0B0E]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label={c.close}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#16161B] text-[#F0D788] ring-1 ring-[#D4AF37]/30 transition-colors hover:bg-[#1E1A11]"
            >
              {isRtl ? (
                <ArrowRight className="h-5 w-5" />
              ) : (
                <ArrowLeft className="h-5 w-5" />
              )}
            </button>
            <h1 className="text-lg font-bold text-[#F5F1E6]">
              {tab === 'deposit' ? c.pageDepositTitle : c.pageWithdrawTitle}
            </h1>
          </div>

          <BrandMark size="sm" orientation="inline" />
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-4 px-4 pt-4">
        {/* Two-tab switcher bar (الإيداع | سحب الأموال) matching reference screenshot */}
        <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-[#111114] ring-1 ring-[#D4AF37]/20">
          <button
            type="button"
            onClick={() => {
              setFeedback(null);
              setTab('deposit');
            }}
            className={`relative flex h-12 cursor-pointer items-center justify-center text-sm font-bold transition-colors ${
              tab === 'deposit'
                ? 'text-[#F0D788]'
                : 'text-[#9F9A8E] hover:text-[#F5F1E6]'
            }`}
          >
            {c.tabDeposit}
            {tab === 'deposit' && (
              <span className="absolute inset-x-10 bottom-0 h-[3px] rounded-full bg-gradient-to-r from-[#A78226] via-[#F0D788] to-[#A78226]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setFeedback(null);
              setTab('withdraw');
            }}
            className={`relative flex h-12 cursor-pointer items-center justify-center text-sm font-bold transition-colors ${
              tab === 'withdraw'
                ? 'text-[#F0D788]'
                : 'text-[#9F9A8E] hover:text-[#F5F1E6]'
            }`}
          >
            {c.tabWithdraw}
            {tab === 'withdraw' && (
              <span className="absolute inset-x-10 bottom-0 h-[3px] rounded-full bg-gradient-to-r from-[#A78226] via-[#F0D788] to-[#A78226]" />
            )}
          </button>
        </div>

        {/* Main Payment Card matching IMG_2349_8b9458e3.png in obsidian & gold */}
        {tab === 'deposit' ? (
          <div className="overflow-hidden rounded-[26px] bg-[#111114] ring-1 ring-[#D4AF37]/25 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.92)]">
            <div className="bst-gold-rim h-[2.5px] w-full" aria-hidden="true" />

            {/* Card Header with close X and centered method emblem */}
            <div className="relative flex flex-col items-center border-b border-white/8 bg-[#151519] px-5 py-6">
              <button
                type="button"
                onClick={onBack}
                aria-label={c.close}
                className="absolute top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#9F9A8E] transition-colors hover:bg-white/6 hover:text-[#F5F1E6] ltr:right-3.5 rtl:left-3.5"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#231D10] to-[#0E0D0A] text-[#F0D788] ring-1 ring-[#D4AF37]/50 shadow-[0_12px_30px_-10px_rgba(212,175,55,0.45)]">
                <Landmark className="h-8 w-8" strokeWidth={1.7} />
              </div>
              <p className="mt-3 text-base font-bold text-[#F5F1E6]">
                {c.methodTitle}
              </p>
            </div>

            <form onSubmit={handleDepositSubmit} className="space-y-5 p-5 sm:p-6">
              {/* 10-minute Instruction Banner (replaces blue banner with luxury obsidian-gold banner) */}
              <div className="flex items-start gap-3 rounded-2xl bg-gradient-to-l from-[#241E10] via-[#1B170D] to-[#17140C] px-4 py-3.5 text-sm leading-6 text-[#F5E6B3] ring-1 ring-[#D4AF37]/40">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E6C96D]" />
                <p className="tabular-nums">{c.timerText(formattedTimer)}</p>
              </div>

              {/* Payment Account Number + Copy Icon */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0B0B0E] px-4 py-3.5 ring-1 ring-white/10">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#A8A397]">
                    {c.paymentAccountLabel}
                  </p>
                  <p
                    dir="ltr"
                    className={`mt-1 break-all text-base font-bold tracking-wider tabular-nums text-[#F0D788] sm:text-lg ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    {PAYMENT_ACCOUNT_NUMBER}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPaymentNumber}
                  className="flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#1D190F] px-3.5 text-xs font-bold text-[#F0D788] ring-1 ring-[#D4AF37]/40 transition-colors hover:bg-[#262013]"
                >
                  {copiedAccount ? (
                    <Check className="h-4 w-4 text-[#34D399]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  <span>{copiedAccount ? c.copied : c.copy}</span>
                </button>
              </div>

              {/* Quick VIP amount buttons */}
              <div className="flex flex-wrap gap-2">
                {VIP_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.code}
                    type="button"
                    onClick={() => setAmount(pkg.price.toFixed(2))}
                    className={`h-8 cursor-pointer rounded-full px-3 text-xs font-bold tabular-nums transition-all ${
                      Number(amount) === pkg.price
                        ? 'bst-gold-btn'
                        : 'bg-[#0B0B0E] text-[#EAE4D5] ring-1 ring-[#D4AF37]/25 hover:ring-[#D4AF37]/55'
                    }`}
                  >
                    {pkg.price} د.م.
                  </button>
                ))}
              </div>

              {/* Row 1: Amount */}
              <div className="grid items-center gap-2 sm:grid-cols-12 sm:gap-4">
                <label
                  htmlFor="bst-deposit-amount"
                  className="text-sm font-medium leading-6 text-[#EAE4D5] sm:col-span-6"
                >
                  {c.amountLabel}
                </label>
                <div className="relative sm:col-span-6">
                  <input
                    id="bst-deposit-amount"
                    type="number"
                    min={MIN_DEPOSIT}
                    max={MAX_DEPOSIT}
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    dir="ltr"
                    className="h-12 w-full rounded-xl bg-[#0B0B0E] px-4 text-center text-base font-bold tabular-nums text-[#F0D788] ring-1 ring-[#D4AF37]/30 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Row 2: RIB / Bank Account Number with 0/24 counter */}
              <div className="grid items-start gap-2 sm:grid-cols-12 sm:gap-4">
                <label
                  htmlFor="bst-deposit-rib"
                  className="pt-2.5 text-sm font-medium leading-6 text-[#EAE4D5] sm:col-span-6"
                >
                  {c.ribLabel}
                </label>
                <div className="sm:col-span-6">
                  <input
                    id="bst-deposit-rib"
                    type="text"
                    maxLength={24}
                    value={ribNumber}
                    onChange={(e) => setRibNumber(e.target.value)}
                    placeholder={c.ribPlaceholder}
                    dir="ltr"
                    className="h-12 w-full rounded-xl bg-[#0B0B0E] px-4 text-center text-sm font-semibold tabular-nums text-[#F5F1E6] placeholder-[#6B665C] ring-1 ring-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                  <p
                    dir="ltr"
                    className="mt-1 text-left text-[11px] tabular-nums text-[#8C877B]"
                  >
                    {ribNumber.length}/24
                  </p>
                </div>
              </div>

              {/* Row 3: Receipt Screenshot Upload (+) */}
              <div className="grid items-start gap-3 sm:grid-cols-12 sm:gap-4">
                <div className="space-y-1 sm:col-span-6">
                  <p className="text-sm font-medium leading-6 text-[#EAE4D5]">
                    {c.receiptLabel}
                  </p>
                  <p className="text-[11px] leading-5 text-[#8C877B]">
                    {c.receiptHint}
                  </p>
                </div>

                <div className="flex items-center gap-3 sm:col-span-6 sm:justify-start">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".jpg,.jpeg,.png,.pdf"
                    onChange={handleFileChange}
                    className="sr-only"
                  />

                  {receiptFile ? (
                    <div className="flex w-full items-center gap-3 rounded-xl bg-[#0B0B0E] p-2.5 ring-1 ring-[#D4AF37]/40">
                      {receiptFile.previewUrl ? (
                        <img
                          src={receiptFile.previewUrl}
                          alt={receiptFile.name}
                          className="h-12 w-12 shrink-0 rounded-lg object-cover ring-1 ring-[#D4AF37]/30"
                        />
                      ) : (
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#1D190F] text-[#E6C96D]">
                          <FileText className="h-5 w-5" />
                        </span>
                      )}
                      <span className="min-w-0 flex-1 truncate text-xs font-medium text-[#EAE4D5]">
                        {receiptFile.name}
                      </span>
                      <button
                        type="button"
                        onClick={removeReceipt}
                        aria-label={c.close}
                        className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#FCA5A5] hover:bg-[#2A1414]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      aria-label={c.receiptLabel}
                      className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-2xl border border-dashed border-[#D4AF37]/50 bg-[#0B0B0E] text-[#E6C96D] transition-colors hover:bg-[#1A160D] hover:border-[#F0D788]"
                    >
                      <Plus className="h-7 w-7" />
                    </button>
                  )}
                </div>
              </div>

              {/* Row 4: Transaction ID with 0/12 counter */}
              <div className="grid items-start gap-2 sm:grid-cols-12 sm:gap-4">
                <label
                  htmlFor="bst-deposit-txid"
                  className="pt-2.5 text-sm font-medium leading-6 text-[#EAE4D5] sm:col-span-6"
                >
                  {c.txIdLabel}
                </label>
                <div className="sm:col-span-6">
                  <input
                    id="bst-deposit-txid"
                    type="text"
                    maxLength={12}
                    value={txId}
                    onChange={(e) => setTxId(e.target.value)}
                    placeholder={c.txIdPlaceholder}
                    dir="ltr"
                    className="h-12 w-full rounded-xl bg-[#0B0B0E] px-4 text-center text-sm font-semibold tabular-nums text-[#F5F1E6] placeholder-[#6B665C] ring-1 ring-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                  />
                  <p
                    dir="ltr"
                    className="mt-1 text-left text-[11px] tabular-nums text-[#8C877B]"
                  >
                    {txId.length}/12
                  </p>
                </div>
              </div>

              {feedback && (
                <div
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                  className={`flex items-start gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium ring-1 ${
                    feedback.type === 'error'
                      ? 'bg-[#2A1414] text-[#FCA5A5] ring-[#EF4444]/35'
                      : 'bg-[#1D190E] text-[#F0D788] ring-[#D4AF37]/40'
                  }`}
                >
                  {feedback.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <button
                type="submit"
                className="bst-gold-btn h-[52px] w-full cursor-pointer rounded-2xl text-base font-bold"
              >
                {c.submitDeposit}
              </button>

              <div className="rounded-2xl bg-[#18150D] p-4 ring-1 ring-[#D4AF37]/30">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B0B0E] text-[#E6C96D] ring-1 ring-[#D4AF37]/30">
                    <Send className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div>
                      <p className="text-xs font-bold text-[#F0D788]">
                        {c.depositSupportTitle}
                      </p>
                      <p className="mt-1 text-xs leading-6 text-[#EAE4D5]">
                        {c.depositSupportText}
                      </p>
                    </div>
                    <a
                      href={TELEGRAM_GROUP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#0B0B0E] px-3.5 text-xs font-bold text-[#F0D788] ring-1 ring-[#D4AF37]/40 transition-colors hover:bg-[#231D11]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{c.depositSupportBtn}</span>
                    </a>
                  </div>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Withdraw Tab */
          <div className="overflow-hidden rounded-[26px] bg-[#111114] p-5 ring-1 ring-[#D4AF37]/25 sm:p-6">
            <div className="bst-balance-card mb-5 flex items-center justify-between gap-4 rounded-2xl p-4 ring-1 ring-[#D4AF37]/30">
              <span className="text-sm font-medium text-[#A8A397]">
                {c.withdrawBalanceLabel}
              </span>
              <span
                dir="ltr"
                className="text-2xl font-bold tabular-nums text-[#F0D788]"
              >
                {formatCurrency(account.balance, lang)}
              </span>
            </div>

            <form onSubmit={handleWithdrawSubmit} className="space-y-4">
              <div className="space-y-2.5">
                <label className="text-sm font-medium text-[#EAE4D5]">
                  {c.withdrawAmountLabel}
                </label>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {WITHDRAW_AMOUNTS.map((val) => {
                    const selected = withdrawAmount === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => {
                          setWithdrawAmount(val);
                          setFeedback(null);
                        }}
                        dir="ltr"
                        className={`flex h-12 cursor-pointer items-center justify-center rounded-xl text-sm font-bold tabular-nums transition-all ${
                          selected
                            ? 'bst-gold-btn'
                            : 'bg-[#0B0B0E] text-[#F0D788] ring-1 ring-[#D4AF37]/30 hover:bg-[#19160E] hover:ring-[#D4AF37]/60'
                        }`}
                      >
                        {val} {lang === 'ar' ? 'د.م.' : 'MAD'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-[#EAE4D5]">
                  {c.withdrawAccountLabel}
                </label>
                <input
                  type="text"
                  maxLength={24}
                  value={withdrawAccount}
                  onChange={(e) => setWithdrawAccount(e.target.value)}
                  placeholder={c.ribPlaceholder}
                  dir="ltr"
                  className="h-12 w-full rounded-xl bg-[#0B0B0E] px-4 text-sm font-semibold tabular-nums text-[#F5F1E6] placeholder-[#6B665C] ring-1 ring-white/12 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                />
              </div>

              {feedback && (
                <div
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium ring-1 ${
                    feedback.type === 'error'
                      ? 'bg-[#2A1414] text-[#FCA5A5] ring-[#EF4444]/35'
                      : 'bg-[#1D190E] text-[#F0D788] ring-[#D4AF37]/40'
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                className="bst-gold-btn h-[52px] w-full cursor-pointer rounded-2xl text-base font-bold"
              >
                {c.submitWithdraw}
              </button>
            </form>
          </div>
        )}

        {/* Recent Local Orders */}
        {orders.length > 0 && (
          <div className="overflow-hidden rounded-[22px] bg-[#111114] p-4 ring-1 ring-[#D4AF37]/20">
            <h2 className="mb-3 text-sm font-bold text-[#F5F1E6]">
              {c.recentTitle}
            </h2>
            <div className="divide-y divide-white/8">
              {orders.slice(0, 5).map((ord) => (
                <div
                  key={ord.id}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-[#EAE4D5]">
                      {ord.type === 'deposit' ? c.tabDeposit : c.tabWithdraw} ·{' '}
                      <span dir="ltr" className="tabular-nums text-[#E6C96D]">
                        {ord.id}
                      </span>
                    </p>
                    <p dir="ltr" className="truncate text-[#8C877B]">
                      {ord.bankAccount}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className={`shrink-0 font-bold tabular-nums ${
                      ord.type === 'deposit'
                        ? 'text-[#34D399]'
                        : 'text-[#F0D788]'
                    }`}
                  >
                    {ord.type === 'deposit' ? '+' : '-'}
                    {formatCurrency(ord.amount, lang)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
```

## File: `src/components/RouletteView.tsx`

```tsx
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Lang } from '../data/translations';
import { formatCurrency } from '../data/vipPackages';
import {
  ROULETTE_SEGMENTS,
  commitRouletteResult,
  spinRouletteWheel,
  type AccountRecord,
} from '../utils/referralStore';
import { BrandMark } from './BrandMark';

interface RouletteViewProps {
  lang: Lang;
  account: AccountRecord;
  onAccountUpdated: (updated: AccountRecord) => void;
  onBack: () => void;
}

const COPY = {
  ar: {
    title: 'عجلة الروليت',
    welcome: 'مرحباً بك',
    balanceLabel: 'الرصيد الحالي',
    spinsLabel: 'السحوبات المتاحة',
    prizeBadge: (val: string) => `جائزة ${val}`,
    spinBtn: 'سحب العجلة الآن',
    spinningBtn: 'جاري السحب...',
    noSpinsBtn: 'لا توجد سحوبات متاحة حالياً',
    scheduleNote:
      'تُضاف سحبة مجانية تلقائياً كل يوم جمعة، بالإضافة إلى سحبة مجانية في اليوم الأول.',
    alwaysPrizeNote: 'الجوائز المتاحة: 1 د.م. أو 5 د.م. فقط',
    wonMessage: (val: string) =>
      `مبروك! ربحت ${val} وتمت إضافتها إلى رصيدك.`,
    historyTitle: 'سجل سحوباتك',
    emptyHistory: 'لم تقم بأي سحبة بعد.',
    back: 'رجوع',
  },
  en: {
    title: 'Roulette Wheel',
    welcome: 'Welcome',
    balanceLabel: 'Current Balance',
    spinsLabel: 'Available Spins',
    prizeBadge: (val: string) => `Prize ${val}`,
    spinBtn: 'Spin the Wheel Now',
    spinningBtn: 'Spinning...',
    noSpinsBtn: 'No spins available right now',
    scheduleNote:
      'One free spin is added automatically every Friday, plus a free welcome spin on your first day.',
    alwaysPrizeNote: 'Available rewards: 1 MAD or 5 MAD only',
    wonMessage: (val: string) =>
      `Congratulations! You won ${val}, added to your balance.`,
    historyTitle: 'Your Spin History',
    emptyHistory: 'No spins recorded yet.',
    back: 'Back',
  },
} as const;

const SEGMENT_COUNT = ROULETTE_SEGMENTS.length; // 8
const SLICE_DEG = 360 / SEGMENT_COUNT; // 45 deg
const CENTER = 160;
const RADIUS = 146;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeSlice(index: number) {
  const start = index * SLICE_DEG;
  const end = start + SLICE_DEG;
  const p1 = polarToCartesian(CENTER, CENTER, RADIUS, start);
  const p2 = polarToCartesian(CENTER, CENTER, RADIUS, end);
  return `M ${CENTER} ${CENTER} L ${p1.x} ${p1.y} A ${RADIUS} ${RADIUS} 0 0 1 ${p2.x} ${p2.y} Z`;
}

export function RouletteView({
  lang,
  account,
  onAccountUpdated,
  onBack,
}: RouletteViewProps) {
  const c = COPY[lang];
  const isRtl = lang === 'ar';

  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winPrize, setWinPrize] = useState<1 | 5 | null>(null);
  const currentRotRef = useRef(0);

  const handleSpin = () => {
    if (spinning || account.rouletteSpins <= 0) return;

    const result = spinRouletteWheel(account.id);
    if (!result.ok) return;

    setWinPrize(null);
    setSpinning(true);

    // Compute exact rotation so chosen segment center lands directly beneath the top pointer (0 deg)
    const sliceCenterAngle = result.segmentIndex * SLICE_DEG + SLICE_DEG / 2;
    const targetMod = (360 - sliceCenterAngle) % 360;
    const currentMod = ((currentRotRef.current % 360) + 360) % 360;
    const deltaToTarget = (targetMod - currentMod + 360) % 360;
    const fullTurns = 6 * 360;
    const nextRotation = currentRotRef.current + fullTurns + deltaToTarget;

    currentRotRef.current = nextRotation;
    setRotation(nextRotation);

    window.setTimeout(() => {
      const updated = commitRouletteResult(account.id, result.prize);
      if (updated) {
        onAccountUpdated(updated);
      }
      setWinPrize(result.prize);
      setSpinning(false);
    }, 4300);
  };

  return (
    <div className="bst-ambient-bg min-h-svh pb-12">
      {/* Header matching IMG_2389_c2c44857.png in obsidian & gold */}
      <header className="sticky top-0 z-30 border-b border-[#D4AF37]/20 bg-[#08080A]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label={c.back}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#141418] text-[#F0D788] ring-1 ring-[#D4AF37]/30 transition-colors hover:bg-[#1E1A11]"
            >
              {isRtl ? (
                <ArrowRight className="h-5 w-5" />
              ) : (
                <ArrowLeft className="h-5 w-5" />
              )}
            </button>
            <span className="text-base font-bold text-[#F5F1E6]">
              {c.title}
            </span>
          </div>

          <BrandMark size="sm" orientation="inline" />
        </div>
      </header>

      <main className="mx-auto max-w-xl px-4 pt-5 space-y-5">
        {/* Main Obsidian-Gold Roulette Card */}
        <div className="overflow-hidden rounded-[28px] bg-[#101014] p-5 ring-1 ring-[#D4AF37]/25 shadow-[0_30px_90px_-24px_rgba(0,0,0,0.95)] sm:p-7">
          {/* Greeting Row */}
          <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-4">
            <div className="min-w-0">
              <p className="text-base font-bold text-[#F0D788]">{c.welcome}</p>
              <p
                dir="ltr"
                className={`mt-0.5 truncate text-xs tabular-nums text-[#9F9A8E] ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {account.identifier}
              </p>
            </div>
            <span className="shrink-0 text-xs font-semibold text-[#E6C96D]">
              #{account.inviteCode}
            </span>
          </div>

          {/* Title + Last Prize Pill */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <h1 className="text-2xl font-bold text-[#F0D788]">{c.title}</h1>

            {account.lastRoulettePrize !== null && (
              <span className="shrink-0 rounded-full bg-[#1C180F] px-3.5 py-1.5 text-xs font-bold tabular-nums text-[#F0D788] ring-1 ring-[#D4AF37]/40">
                {c.prizeBadge(formatCurrency(account.lastRoulettePrize, lang))}
              </span>
            )}
          </div>

          {/* Balance & Available Spins 2-Column Strip */}
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#0B0B0F] p-4 ring-1 ring-[#D4AF37]/20">
              <p className="text-xs font-medium text-[#9F9A8E]">
                {c.balanceLabel}
              </p>
              <p
                dir="ltr"
                className={`mt-1.5 text-xl font-bold tabular-nums text-[#F5F1E6] sm:text-2xl ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {formatCurrency(account.balance, lang)}
              </p>
            </div>

            <div className="rounded-2xl bg-[#0B0B0F] p-4 ring-1 ring-[#D4AF37]/20">
              <p className="text-xs font-medium text-[#9F9A8E]">
                {c.spinsLabel}
              </p>
              <p
                dir="ltr"
                className={`mt-1.5 text-2xl font-bold tabular-nums text-[#F0D788] ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                {account.rouletteSpins}
              </p>
            </div>
          </div>

          {/* Rotating 8-Segment SVG Roulette Wheel */}
          <div className="relative mx-auto my-7 flex w-full max-w-[320px] flex-col items-center">
            {/* Top Gold Pointer Triangle */}
            <div
              className="relative z-20 -mb-3 h-0 w-0 border-x-[13px] border-t-[22px] border-x-transparent border-t-[#F0D788] drop-shadow-[0_4px_10px_rgba(212,175,55,0.55)]"
              aria-hidden="true"
            />

            <div className="relative aspect-square w-full">
              <svg
                viewBox="0 0 320 320"
                className="h-full w-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning
                    ? 'transform 4.2s cubic-bezier(0.14, 0.85, 0.18, 1)'
                    : 'none',
                }}
                role="img"
                aria-label={c.title}
              >
                <defs>
                  <linearGradient id="bstWheelGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F0D788" />
                    <stop offset="55%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#A68025" />
                  </linearGradient>
                  <radialGradient id="bstWheelHub" cx="40%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#F7E4A6" />
                    <stop offset="60%" stopColor="#C9A034" />
                    <stop offset="100%" stopColor="#7C5D16" />
                  </radialGradient>
                </defs>

                {/* Outer brushed gold bezel */}
                <circle
                  cx={CENTER}
                  cy={CENTER}
                  r="156"
                  fill="url(#bstWheelGold)"
                />
                <circle cx={CENTER} cy={CENTER} r="147" fill="#0B0F17" />

                {/* 8 Alternating Gold / Deep Obsidian-Navy Wedges */}
                {ROULETTE_SEGMENTS.map((value, idx) => {
                  const isGold = idx % 2 === 0;
                  const midAngle = idx * SLICE_DEG + SLICE_DEG / 2;
                  const labelPos = polarToCartesian(CENTER, CENTER, 96, midAngle);
                  return (
                    <g key={`slice-${idx}`}>
                      <path
                        d={describeSlice(idx)}
                        fill={isGold ? '#D4AF37' : '#101521'}
                        stroke="#0B0A07"
                        strokeWidth="1.5"
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y}
                        fill={isGold ? '#0B0A07' : '#F5F1E6'}
                        fontSize="17"
                        fontWeight="700"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${midAngle} ${labelPos.x} ${labelPos.y})`}
                      >
                        {lang === 'ar' ? `${value} د.م.` : `${value} MAD`}
                      </text>
                    </g>
                  );
                })}

                {/* Center metallic gold hub */}
                <circle
                  cx={CENTER}
                  cy={CENTER}
                  r="25"
                  fill="#0B0A07"
                  stroke="#F0D788"
                  strokeWidth="3"
                />
                <circle cx={CENTER} cy={CENTER} r="18" fill="url(#bstWheelHub)" />
              </svg>
            </div>
          </div>

          {/* Win Banner */}
          {winPrize !== null && (
            <div
              role="status"
              className="mb-4 flex items-center justify-center gap-2 rounded-2xl bg-[#1D190E] px-4 py-3 text-center text-sm font-bold text-[#F0D788] ring-1 ring-[#D4AF37]/45"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#34D399]" />
              <span>{c.wonMessage(formatCurrency(winPrize, lang))}</span>
            </div>
          )}

          {/* Primary Brushed-Gold Spin Button */}
          <button
            type="button"
            disabled={spinning || account.rouletteSpins <= 0}
            onClick={handleSpin}
            className="bst-gold-btn h-[54px] w-full cursor-pointer rounded-2xl text-base font-bold disabled:cursor-not-allowed disabled:opacity-55"
          >
            {spinning
              ? c.spinningBtn
              : account.rouletteSpins > 0
                ? c.spinBtn
                : c.noSpinsBtn}
          </button>
        </div>

        {/* Spin History */}
        <div className="rounded-[24px] bg-[#111114] p-5 ring-1 ring-[#D4AF37]/20">
          <h2 className="mb-3 text-sm font-bold text-[#F5F1E6]">
            {c.historyTitle}
          </h2>
          {account.rouletteHistory.length === 0 ? (
            <p className="py-4 text-center text-xs text-[#8C877B]">
              {c.emptyHistory}
            </p>
          ) : (
            <div className="divide-y divide-white/8">
              {account.rouletteHistory.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <span className="text-xs tabular-nums text-[#9F9A8E]">
                    {new Date(item.createdAt).toLocaleString(
                      lang === 'ar' ? 'ar-MA' : 'en-US',
                    )}
                  </span>
                  <span
                    dir="ltr"
                    className="font-bold tabular-nums text-[#34D399]"
                  >
                    +{formatCurrency(item.prize, lang)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
```
