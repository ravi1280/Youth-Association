'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  PieChart,
  Plus,
  Receipt,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
  INITIAL_EXPENSE_REQUESTS,
  INITIAL_MEMBER_DUES,
  INITIAL_TRANSACTIONS,
  PROJECT_BUDGETS,
} from '../data/treasurerData';

const formatLkr = (amount) => `LKR ${Number(amount).toLocaleString('en-US')}`;

export default function TreasurerPage() {
  const { user } = useAuth();
  const { lang, t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();

  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [dues, setDues] = useState(INITIAL_MEMBER_DUES);
  const [requests, setRequests] = useState(INITIAL_EXPENSE_REQUESTS);

  const [txFilter, setTxFilter] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTx, setNewTx] = useState({
    title: '',
    category: 'Member Dues',
    type: 'income',
    amount: '',
  });

  const stats = useMemo(() => {
    const baseOpeningBalance = 400700;
    const totalIncome = transactions
      .filter((tx) => tx.type === 'income')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const totalExpenses = transactions
      .filter((tx) => tx.type === 'expense')
      .reduce((sum, tx) => sum + tx.amount, 0);
    const pendingCount = requests.filter((r) => r.status === 'pending').length;

    return {
      balance: baseOpeningBalance + totalIncome - totalExpenses,
      totalIncome,
      totalExpenses,
      pendingCount,
    };
  }, [transactions, requests]);

  useEffect(() => {
    if (!user || user.role !== 'treasurer') {
      router.replace('/login');
    }
  }, [user, router]);

  if (!user || user.role !== 'treasurer') {
    return null;
  }

  const handleAddTransaction = (e) => {
    e.preventDefault();
    const numericAmount = Number(newTx.amount);
    if (!newTx.title.trim() || !numericAmount || numericAmount <= 0) return;

    const entry = {
      id: `TXN-${1043 + transactions.length}`,
      date: new Date().toISOString().slice(0, 10),
      title: { en: newTx.title.trim(), si: newTx.title.trim() },
      category: { en: newTx.category, si: newTx.category },
      type: newTx.type,
      amount: numericAmount,
      status: 'Completed',
    };

    setTransactions((prev) => [entry, ...prev]);
    setNewTx({ title: '', category: 'Member Dues', type: 'income', amount: '' });
    setShowAddForm(false);
  };

  const toggleDueStatus = (id) => {
    setDues((prev) =>
      prev.map((member) =>
        member.id === id ? { ...member, paid: !member.paid } : member
      )
    );
  };

  const handleRequestAction = (id, nextStatus) => {
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: nextStatus } : req))
    );
  };

  const handleExportCsv = () => {
    const header = 'ID,Date,Description,Category,Type,Amount (LKR)\n';
    const rows = transactions
      .map(
        (tx) =>
          `${tx.id},${tx.date},"${tx.title[lang].replace(/"/g, '""')}",${tx.category[lang]},${tx.type},${tx.amount}`
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ya-treasurer-ledger.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  const subTabs = [
    { to: '/treasurer', label: t.treasurer.tabs.overview, icon: LayoutDashboard, end: true },
    { to: '/treasurer/transactions', label: t.treasurer.tabs.transactions, icon: Receipt },
    { to: '/treasurer/dues', label: t.treasurer.tabs.dues, icon: Users },
    { to: '/treasurer/budgets', label: t.treasurer.tabs.budgets, icon: PieChart },
    { to: '/treasurer/reports', label: t.treasurer.tabs.reports, icon: FileSpreadsheet },
  ];

  const filteredTransactions =
    txFilter === 'all'
      ? transactions
      : transactions.filter((tx) => tx.type === txFilter);

  const paidDuesCount = dues.filter((d) => d.paid).length;
  const collectionRate = Math.round((paidDuesCount / dues.length) * 100);

  return (
    <div className="bg-slate-50/50 min-h-[calc(100vh-4.5rem)] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.treasurer.badge} · {user.name}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              {t.treasurer.welcome}
            </h1>
            <p className="mt-1 text-sm text-slate-600">{t.treasurer.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            {t.treasurer.addTx}
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="mt-7 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {subTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.end
              ? pathname === tab.to
              : pathname?.startsWith(tab.to);
            return (
              <Link
                key={tab.to}
                href={tab.to}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* Quick Add Transaction Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddTransaction}
            className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <div className="grid gap-4 sm:grid-cols-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">
                  {t.treasurer.txForm.title}
                </label>
                <input
                  type="text"
                  required
                  value={newTx.title}
                  onChange={(e) => setNewTx((p) => ({ ...p, title: e.target.value }))}
                  placeholder={t.treasurer.txForm.titlePlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.treasurer.txForm.type}
                </label>
                <select
                  value={newTx.type}
                  onChange={(e) => setNewTx((p) => ({ ...p, type: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                >
                  <option value="income">{t.treasurer.txForm.income}</option>
                  <option value="expense">{t.treasurer.txForm.expense}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  {t.treasurer.txForm.amount}
                </label>
                <input
                  type="number"
                  min="1"
                  required
                  value={newTx.amount}
                  onChange={(e) => setNewTx((p) => ({ ...p, amount: e.target.value }))}
                  placeholder="5000"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-slate-900"
                />
              </div>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                {t.treasurer.txForm.cancel}
              </button>
              <button
                type="submit"
                className="rounded-full bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                {t.treasurer.txForm.save}
              </button>
            </div>
          </form>
        )}

        {/* Nested Views */}
        <div className="mt-7">
          {pathname === '/treasurer/transactions' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.treasurer.tabs.transactions}
                </h2>
                <div className="flex gap-2">
                  {['all', 'income', 'expense'].map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setTxFilter(f)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                        txFilter === f
                          ? 'bg-slate-900 text-white'
                          : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {t.treasurer.filters[f]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 divide-y divide-slate-100">
                {filteredTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {tx.title[lang]}
                      </p>
                      <p className="text-xs text-slate-500">
                        {tx.id} · {tx.date} · {tx.category[lang]}
                      </p>
                    </div>
                    <span
                      className={`text-sm font-bold ${
                        tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'}
                      {formatLkr(tx.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : pathname === '/treasurer/dues' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t.treasurer.duesTitle}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {t.treasurer.duesSubtitle}
              </p>

              <div className="mt-5 divide-y divide-slate-100">
                {dues.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {member.name[lang]}
                      </p>
                      <p className="text-xs text-slate-500">
                        {member.role[lang]} · {member.month} · {formatLkr(member.amount)}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          member.paid
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {member.paid ? t.treasurer.paid : t.treasurer.pendingStatus}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleDueStatus(member.id)}
                        className="rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        {member.paid ? t.treasurer.markPending : t.treasurer.markPaid}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : pathname === '/treasurer/budgets' ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.treasurer.budgetsTitle}
                </h2>
                <div className="mt-5 space-y-5">
                  {PROJECT_BUDGETS.map((b) => {
                    const pct = Math.min(
                      100,
                      Math.round((b.spent / b.allocated) * 100)
                    );
                    return (
                      <div key={b.id}>
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-slate-800">{b.project[lang]}</span>
                          <span className="text-slate-500">{pct}%</span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-slate-900"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <div className="mt-1.5 flex justify-between text-[11px] text-slate-500">
                          <span>
                            {t.treasurer.spent}: {formatLkr(b.spent)}
                          </span>
                          <span>
                            {t.treasurer.allocated}: {formatLkr(b.allocated)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-bold text-slate-900">
                  {t.treasurer.approvalsTitle}
                </h2>
                <div className="mt-5 space-y-4">
                  {requests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {req.item[lang]}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {req.requester[lang]} · {req.date}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-slate-900">
                          {formatLkr(req.amount)}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        {req.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleRequestAction(req.id, 'approved')}
                              className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                            >
                              <Check className="h-3.5 w-3.5" />
                              {t.treasurer.approve}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRequestAction(req.id, 'declined')}
                              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                            >
                              <X className="h-3.5 w-3.5" />
                              {t.treasurer.decline}
                            </button>
                          </>
                        ) : (
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              req.status === 'approved'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-rose-50 text-rose-700'
                            }`}
                          >
                            {req.status === 'approved'
                              ? t.treasurer.approved
                              : t.treasurer.declined}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : pathname === '/treasurer/reports' ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {t.treasurer.reportsTitle}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {t.treasurer.reportsSubtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
                >
                  <Download className="h-4 w-4" />
                  {t.treasurer.exportCsv}
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    {t.treasurer.netSurplus}
                  </p>
                  <p className="mt-2 font-display text-xl font-extrabold text-emerald-600">
                    +{formatLkr(stats.totalIncome - stats.totalExpenses)}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    {t.treasurer.collectionRate}
                  </p>
                  <p className="mt-2 font-display text-xl font-extrabold text-slate-900">
                    {collectionRate}% ({paidDuesCount}/{dues.length})
                  </p>
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <p className="text-xs font-semibold text-slate-500">
                    {t.treasurer.kpis.balance}
                  </p>
                  <p className="mt-2 font-display text-xl font-extrabold text-slate-900">
                    {formatLkr(stats.balance)}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-7">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.treasurer.kpis.balance}</span>
                    <Wallet className="h-4 w-4 text-slate-900" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    {formatLkr(stats.balance)}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.treasurer.kpis.income}</span>
                    <ArrowDownLeft className="h-4 w-4 text-emerald-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-emerald-600">
                    +{formatLkr(stats.totalIncome)}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.treasurer.kpis.expenses}</span>
                    <ArrowUpRight className="h-4 w-4 text-rose-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-rose-600">
                    -{formatLkr(stats.totalExpenses)}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{t.treasurer.kpis.pending}</span>
                    <Receipt className="h-4 w-4 text-amber-600" />
                  </div>
                  <p className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                    {stats.pendingCount}
                  </p>
                </div>
              </div>

              {/* Recent Transactions */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    {t.treasurer.recentTx}
                  </h2>
                  <Link
                    href="/treasurer/transactions"
                    className="text-xs font-semibold text-slate-700 hover:text-slate-900 hover:underline"
                  >
                    {t.treasurer.viewAll}
                  </Link>
                </div>

                <div className="mt-4 divide-y divide-slate-100">
                  {transactions.slice(0, 5).map((tx) => (
                    <div
                      key={tx.id}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {tx.title[lang]}
                        </p>
                        <p className="text-xs text-slate-500">
                          {tx.id} · {tx.date} · {tx.category[lang]}
                        </p>
                      </div>
                      <span
                        className={`text-sm font-bold ${
                          tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}
                        {formatLkr(tx.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

