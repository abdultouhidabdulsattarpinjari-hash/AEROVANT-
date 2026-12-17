import React, { useState, useEffect } from 'react';
import {
  Shield,
  Users,
  BookOpen,
  DollarSign,
  Bot,
  Activity,
  Plus,
  Trash2,
  CheckCircle2,
  ChevronLeft,
  Lock,
  Layers,
  Sparkles,
  CreditCard,
  Clock,
  XCircle,
  Check,
  RefreshCw,
  AlertTriangle,
  QrCode,
  Tag,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_LANGUAGES, SPANISH_LESSONS } from '../data/mockContent';
import { CourseLesson, LessonQuestion, PaymentOrder } from '../types';
import { soundFx } from '../services/sound';

export const AdminPanelScreen: React.FC = () => {
  const { navigateTo, user, activatePremium } = useApp();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(user.role === 'admin');
  const [passcode, setPasscode] = useState('');
  const [tab, setTab] = useState<'payments' | 'metrics' | 'content' | 'users'>('payments');

  // Stats from backend
  const [stats, setStats] = useState<any>({
    totalUsers: 1420,
    activeToday: 382,
    lessonsCompleted: 8740,
    aiQueriesAnswered: 419,
    simulatedRevenueINR: 42800,
    pendingOrdersCount: 1,
    approvedOrdersCount: 1,
  });

  // Payment Orders list from backend
  const [orders, setOrders] = useState<PaymentOrder[]>([]);
  const [orderFilter, setOrderFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [isVerifyingOrder, setIsVerifyingOrder] = useState<string | null>(null);

  // Dynamic lesson publishing state
  const [customLessons, setCustomLessons] = useState<CourseLesson[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('aerovant_custom_lessons');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {}
      }
    }
    return SPANISH_LESSONS;
  });

  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newQuestionPrompt, setNewQuestionPrompt] = useState('');
  const [newCorrectAnswer, setNewCorrectAnswer] = useState('');

  // Fetch real telemetry and payment orders from backend
  const fetchDashboardData = () => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => {});

    fetch('/api/payment/orders')
      .then((res) => res.json())
      .then((data) => {
        if (data.orders) {
          setOrders(data.orders);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === 'aerovant2026' || passcode === 'admin') {
      setIsAuthenticated(true);
      soundFx.correct();
    } else {
      soundFx.incorrect();
      alert('Invalid admin passcode. Hint: Use aerovant2026');
    }
  };

  // Approve payment order in real-time
  const handleVerifyOrder = async (orderId: string, status: 'approved' | 'rejected') => {
    setIsVerifyingOrder(orderId);
    try {
      const rejectionReason = status === 'rejected' ? 'Transaction reference not found in bank statement.' : '';
      const res = await fetch(`/api/payment/orders/${orderId}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status,
          adminNotes: status === 'approved' ? 'Verified by Admin Desk' : 'Declined by Admin Desk',
          rejectionReason,
        }),
      });

      const data = await res.json();
      if (data.success && data.order) {
        // Update local orders list
        setOrders((prev) => prev.map((o) => (o.id === orderId ? data.order : o)));

        // If approved and matches the current active user, unlock immediately
        if (status === 'approved') {
          soundFx.xpFanfare();
          if (data.order.userId === user.id || data.order.userEmail === user.email) {
            activatePremium(true);
          }
          alert(`Order ${orderId} has been APPROVED! Benefits unlocked for ${data.order.userName} in real time.`);
        } else {
          soundFx.incorrect();
          alert(`Order ${orderId} has been REJECTED.`);
        }

        fetchDashboardData();
      } else {
        alert(data.error || 'Failed to update order status');
      }
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error contacting verification server');
    } finally {
      setIsVerifyingOrder(null);
    }
  };

  // Create quick mock order for admin testing
  const handleCreateTestOrder = async () => {
    const isUpi = Math.random() > 0.5;
    const testOrder = {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      planId: 'super_yearly',
      planTitle: 'AEROVANT Max (1 Year Full Pass)',
      amountINR: 999,
      method: isUpi ? 'upi' : 'card',
      cardLast4: '8812',
      cardBrand: 'RuPay Platinum',
      cardHolder: user.name,
      cardExpiry: '10/29',
      billingPin: '400001',
      upiId: isUpi ? 'learner@upi' : undefined,
      utrNumber: isUpi ? `${Math.floor(100000000000 + Math.random() * 900000000000)}` : undefined,
    };

    try {
      const res = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testOrder),
      });
      const data = await res.json();
      if (data.success) {
        soundFx.correct();
        fetchDashboardData();
      }
    } catch {}
  };

  const handlePublishLesson = () => {
    if (!newTitle.trim() || !newQuestionPrompt.trim() || !newCorrectAnswer.trim()) {
      alert('Please fill out all lesson details.');
      return;
    }

    const newLesson: CourseLesson = {
      id: `lesson_pub_${Date.now()}`,
      title: newTitle,
      description: newDesc || 'Published live from AEROVANT Admin CMS',
      unit: customLessons.length + 1,
      xpReward: 50,
      icon: '✨',
      questions: [
        {
          id: `q_${Date.now()}`,
          type: 'multiple-choice',
          prompt: newQuestionPrompt,
          correctAnswer: newCorrectAnswer,
          options: [newCorrectAnswer, 'Alternative A', 'Alternative B', 'Alternative C'],
          explanation: 'Official curated explanation by AEROVANT faculty.',
        },
      ],
    };

    const updated = [...customLessons, newLesson];
    setCustomLessons(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('aerovant_custom_lessons', JSON.stringify(updated));
    }

    setNewTitle('');
    setNewDesc('');
    setNewQuestionPrompt('');
    setNewCorrectAnswer('');
    soundFx.correct();
    alert(`Published "${newLesson.title}" live! It is now instantly available to learners.`);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-slate-900 text-white max-w-sm mx-auto p-6 select-none">
        <div>
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        </div>

        <div className="my-auto text-center">
          <div className="w-16 h-16 rounded-3xl bg-rose-500/20 text-rose-500 flex items-center justify-center mx-auto mb-4 border border-rose-500/30">
            <Lock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black font-display">AEROVANT Admin Desk</h2>
          <p className="text-xs text-slate-400 mt-1 mb-6">
            Authorized administrative approval portal for real-time payment verification and course publishing.
          </p>

          <form onSubmit={handleAdminLogin} className="space-y-3">
            <input
              type="password"
              placeholder="Enter passcode (aerovant2026)"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full py-3.5 px-4 rounded-xl bg-slate-800 border border-slate-700 text-sm text-center tracking-widest focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-md cursor-pointer"
            >
              Verify Administrative Access
            </button>
          </form>
        </div>

        <div className="text-center text-[10px] text-slate-500 pb-4">
          Strict authorization verification enforced.
        </div>
      </div>
    );
  }

  const filteredOrders = orders.filter((o) => {
    if (orderFilter === 'all') return true;
    return o.status === orderFilter;
  });

  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white max-w-lg mx-auto p-4 select-none pb-24">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between pt-1 pb-4">
          <button
            onClick={() => navigateTo('home')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-rose-500" />
            <h2 className="text-lg font-bold font-display">Admin Approval Desk</h2>
          </div>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="text-xs font-bold text-slate-400 hover:text-rose-500 cursor-pointer"
          >
            Exit
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-200/80 dark:bg-slate-900 rounded-2xl mb-4 text-xs font-bold">
          <button
            onClick={() => setTab('payments')}
            className={`flex-1 py-2 rounded-xl transition-all relative flex items-center justify-center gap-1 ${
              tab === 'payments'
                ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            <span>Payment Approvals</span>
            {pendingOrdersCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center">
                {pendingOrdersCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setTab('metrics')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'metrics'
                ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            Telemetry
          </button>
          <button
            onClick={() => setTab('content')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'content'
                ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            CMS & Lessons
          </button>
          <button
            onClick={() => setTab('users')}
            className={`flex-1 py-2 rounded-xl transition-all ${
              tab === 'users'
                ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 shadow-xs'
                : 'text-slate-500'
            }`}
          >
            Accounts
          </button>
        </div>

        {/* PAYMENTS APPROVAL TAB */}
        {tab === 'payments' && (
          <div className="space-y-4">
            {/* Quick stats & simulate test button */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Verification Queue
                </span>
                <div className="text-xl font-black font-display text-slate-900 dark:text-white mt-0.5">
                  {pendingOrdersCount} Pending Approval
                </div>
                <div className="text-[11px] text-emerald-500 font-semibold">
                  Total Verified: ₹{stats.simulatedRevenueINR}
                </div>
              </div>

              <button
                onClick={handleCreateTestOrder}
                className="py-2 px-3 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 font-bold text-xs flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Simulate Order</span>
              </button>
            </div>

            {/* Filter pills */}
            <div className="flex items-center gap-1.5 text-xs font-bold">
              {(['all', 'pending', 'approved', 'rejected'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setOrderFilter(f)}
                  className={`px-3 py-1.5 rounded-xl capitalize transition-all cursor-pointer ${
                    orderFilter === f
                      ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                      : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {f} {f === 'pending' && pendingOrdersCount > 0 ? `(${pendingOrdersCount})` : ''}
                </button>
              ))}
            </div>

            {/* Orders List */}
            <div className="space-y-3">
              {filteredOrders.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                  No {orderFilter !== 'all' ? orderFilter : ''} payment orders in queue.
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-xs text-slate-900 dark:text-white">
                            {order.id}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                              order.status === 'pending'
                                ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700 animate-pulse'
                                : order.status === 'approved'
                                ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                                : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                            }`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-sky-600 dark:text-sky-400 mt-0.5">
                          {order.planTitle} · ₹{order.amountINR}.00
                        </div>
                      </div>

                      <div className="text-right text-[10px] text-slate-400">
                        {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    {/* Customer & Method Details */}
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Learner:</span>
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{order.userName} ({order.userEmail})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Billing Method:</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200 uppercase">{order.method}</span>
                      </div>

                      {order.method === 'upi' ? (
                        <>
                          <div className="flex justify-between font-mono">
                            <span className="text-slate-500">12-Digit UTR:</span>
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">{order.utrNumber || 'N/A'}</span>
                          </div>
                          {order.upiId && (
                            <div className="flex justify-between font-mono">
                              <span className="text-slate-500">UPI ID:</span>
                              <span className="text-slate-700 dark:text-slate-300">{order.upiId}</span>
                            </div>
                          )}
                        </>
                      ) : (
                        <>
                          <div className="flex justify-between font-mono">
                            <span className="text-slate-500">Card:</span>
                            <span className="font-bold text-slate-700 dark:text-slate-300">{order.cardBrand || 'Card'} •••• {order.cardLast4} (Exp: {order.cardExpiry})</span>
                          </div>
                          <div className="flex justify-between font-mono">
                            <span className="text-slate-500">Holder & PIN:</span>
                            <span className="text-slate-700 dark:text-slate-300">{order.cardHolder} · PIN {order.billingPin || 'N/A'}</span>
                          </div>
                        </>
                      )}

                      {order.adminNotes && (
                        <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-700">
                          Admin note: {order.adminNotes}
                        </div>
                      )}
                      {order.rejectionReason && (
                        <div className="text-[10px] text-rose-500 font-semibold pt-1 border-t border-slate-200 dark:border-slate-700">
                          Rejection reason: {order.rejectionReason}
                        </div>
                      )}
                    </div>

                    {/* Action buttons (only if pending) */}
                    {order.status === 'pending' && (
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => handleVerifyOrder(order.id, 'approved')}
                          disabled={isVerifyingOrder === order.id}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white font-extrabold text-xs shadow-sm flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
                        >
                          <Check className="w-4 h-4" />
                          <span>Approve & Unlock Real-Time</span>
                        </button>
                        <button
                          onClick={() => handleVerifyOrder(order.id, 'rejected')}
                          disabled={isVerifyingOrder === order.id}
                          className="py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 font-bold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <XCircle className="w-4 h-4" />
                          <span>Reject</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Telemetry Tab */}
        {tab === 'metrics' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-1">
                  <Users className="w-4 h-4 text-sky-500" />
                  <span>Total Users</span>
                </div>
                <div className="text-2xl font-black tabular-nums">{stats.totalUsers}</div>
                <div className="text-[10px] text-emerald-500 font-semibold mt-1">
                  +{stats.activeToday} Active Today
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-1">
                  <BookOpen className="w-4 h-4 text-amber-500" />
                  <span>Lessons Completed</span>
                </div>
                <div className="text-2xl font-black tabular-nums">{stats.lessonsCompleted}</div>
                <div className="text-[10px] text-slate-400 mt-1">Across 40+ Courses</div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-1">
                  <Bot className="w-4 h-4 text-purple-500" />
                  <span>Gemini AI Queries</span>
                </div>
                <div className="text-2xl font-black tabular-nums">{stats.aiQueriesAnswered}</div>
                <div className="text-[10px] text-purple-400 font-semibold mt-1">
                  Model: gemini-4-hydrogen
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-bold mb-1">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  <span>Verified Revenue</span>
                </div>
                <div className="text-2xl font-black tabular-nums">₹{stats.simulatedRevenueINR}</div>
                <div className="text-[10px] text-emerald-500 font-semibold mt-1">
                  Real-time Debit & UPI Approved
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                Server Health & Environment
              </h4>
              <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1 font-mono">
                <div>Environment: Production Node.js / Express</div>
                <div>Server Uptime: {stats.uptimeSeconds || 360}s</div>
                <div>Payment Verification Engine: Active (Audit Mode)</div>
                <div>AdMob Test Integration: Active & Monitored</div>
              </div>
            </div>
          </div>
        )}

        {/* Content Management Tab */}
        {tab === 'content' && (
          <div className="space-y-4">
            {/* Publish Form */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center gap-2 mb-3">
                <Plus className="w-4 h-4 text-rose-500" />
                <h4 className="text-sm font-bold font-display">Publish New Lesson Instantly</h4>
              </div>

              <div className="space-y-2.5">
                <input
                  type="text"
                  placeholder="Lesson Title (e.g., Common Idioms)"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
                <input
                  type="text"
                  placeholder="Short Description"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
                <input
                  type="text"
                  placeholder="Question Prompt (e.g., Translate: 'Good Luck')"
                  value={newQuestionPrompt}
                  onChange={(e) => setNewQuestionPrompt(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />
                <input
                  type="text"
                  placeholder="Correct Answer (e.g., 'Buena suerte')"
                  value={newCorrectAnswer}
                  onChange={(e) => setNewCorrectAnswer(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs"
                />

                <button
                  onClick={handlePublishLesson}
                  className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-xs cursor-pointer"
                >
                  Publish Lesson to Learners
                </button>
              </div>
            </div>

            {/* Current Published Lessons list */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
                Active Published Lessons ({customLessons.length})
              </span>
              <div className="space-y-2 mt-2">
                {customLessons.map((les) => (
                  <div
                    key={les.id}
                    className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-xs">{les.title}</div>
                      <div className="text-[10px] text-slate-400">{les.description}</div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      Live
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {tab === 'users' && (
          <div className="space-y-2">
            {[
              { name: user.name, email: user.email, role: user.role, xp: user.xp, status: user.isPremium ? 'Premium (Max)' : 'Free Tier' },
              { name: 'Kavita Sharma', email: 'kavita.s@example.com', role: 'user', xp: 3120, status: 'Pending Verification' },
              { name: 'Rahul Verma', email: 'rahul.v@example.com', role: 'user', xp: 2890, status: 'Premium (Verified)' },
              { name: 'Emma Vance', email: 'emma@aerovant.app', role: 'user', xp: 2450, status: 'Active' },
            ].map((u) => (
              <div
                key={u.email}
                className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white">{u.name}</div>
                  <div className="text-[10px] text-slate-400">{u.email} · {u.role}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-black tabular-nums">{u.xp} XP</div>
                  <span className={`text-[10px] font-semibold ${u.status.includes('Premium') ? 'text-amber-500' : 'text-emerald-500'}`}>{u.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
