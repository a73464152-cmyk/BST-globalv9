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
