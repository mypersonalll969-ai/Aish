import React, { useState } from 'react';
import { 
  TrendingUp, 
  IndianRupee, 
  ShoppingBag, 
  Users, 
  Percent, 
  Sparkles, 
  Download, 
  Plus, 
  Calendar, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { DigitalProduct, RecentCustomer, AnalyticsMetric } from '../../types';
import { weeklyMetrics, monthlyMetrics } from '../../data/mockData';

interface HomeDashboardProps {
  products: DigitalProduct[];
  customers: RecentCustomer[];
  weeklyData?: AnalyticsMetric[];
  monthlyData?: AnalyticsMetric[];
  onNavigateTab: (tab: any) => void;
  onOpenCheckoutForProduct: (product: DigitalProduct) => void;
  onOpenInvoiceModal: (customer: RecentCustomer) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  products = [],
  customers = [],
  weeklyData = weeklyMetrics,
  monthlyData = monthlyMetrics,
  onNavigateTab,
  onOpenCheckoutForProduct,
  onOpenInvoiceModal
}) => {
  const [graphRange, setGraphRange] = useState<'weekly' | 'monthly'>('weekly');
  const activeGraphData = (graphRange === 'weekly' ? weeklyData : monthlyData) || [];

  const totalRevenue = (products || []).reduce((acc, p) => acc + (p?.revenue || 0), 0) + 185000;
  const todayRevenue = 54600;
  const todayOrders = 64;
  const todayVisitors = 2100;
  const conversionRate = ((todayOrders / todayVisitors) * 100).toFixed(1);

  const maxRev = (activeGraphData.length > 0 ? Math.max(...activeGraphData.map(d => d.revenue)) : 1) || 1;
  const chartHeight = 160;
  const chartWidth = 500;
  
  const points = activeGraphData.map((item, idx) => {
    const x = activeGraphData.length > 1 ? (idx / (activeGraphData.length - 1)) * chartWidth : 0;
    const y = chartHeight - (item.revenue / maxRev) * (chartHeight - 30) - 15;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-500/20 relative overflow-hidden purple-glow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> India Creator Studio
              </span>
              <span className="text-xs text-slate-400">Live store synced</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 font-syne">
              Namaste, Ishaan! 🚀
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Your store generated <span className="text-emerald-400 font-bold">₹54,600</span> today from 64 instant UPI orders.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => onNavigateTab('products')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>
            <button
              onClick={() => onNavigateTab('services')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition"
            >
              <Calendar className="w-4 h-4 text-purple-400" /> Book 1:1 Slot
            </button>
            <button
              onClick={() => onNavigateTab('ai-studio')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold shadow-md transition"
            >
              <Sparkles className="w-4 h-4" /> AI Tools
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Today's Sales</span>
            <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400"><TrendingUp className="w-3.5 h-3.5" /></div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white mt-2 font-syne">₹{todayRevenue.toLocaleString('en-IN')}</div>
          <div className="text-[11px] text-emerald-400 font-medium mt-1">+24.5% vs yesterday</div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Revenue</span>
            <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400"><IndianRupee className="w-3.5 h-3.5" /></div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white mt-2 font-syne">₹{(totalRevenue / 100000).toFixed(2)}L</div>
          <div className="text-[11px] text-purple-400 font-medium mt-1">GST 18% Compliant</div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Orders Today</span>
            <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400"><ShoppingBag className="w-3.5 h-3.5" /></div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white mt-2 font-syne">{todayOrders}</div>
          <div className="text-[11px] text-indigo-400 font-medium mt-1">Instant Delivery</div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Visitors</span>
            <div className="p-1.5 rounded-lg bg-sky-500/10 text-sky-400"><Users className="w-3.5 h-3.5" /></div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white mt-2 font-syne">{todayVisitors.toLocaleString()}</div>
          <div className="text-[11px] text-slate-400 font-medium mt-1">Insta + YouTube Bio</div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Conversion</span>
            <div className="p-1.5 rounded-lg bg-pink-500/10 text-pink-400"><Percent className="w-3.5 h-3.5" /></div>
          </div>
          <div className="text-xl sm:text-2xl font-bold text-white mt-2 font-syne">{conversionRate}%</div>
          <div className="text-[11px] text-emerald-400 font-medium mt-1">3x Average</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white font-syne">Revenue Growth</h3>
              <p className="text-xs text-slate-400">Real-time creator sales analytics</p>
            </div>
            <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-semibold">
              <button
                onClick={() => setGraphRange('weekly')}
                className={`px-3 py-1 rounded-lg transition ${graphRange === 'weekly' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Weekly
              </button>
              <button
                onClick={() => setGraphRange('monthly')}
                className={`px-3 py-1 rounded-lg transition ${graphRange === 'monthly' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="relative pt-4">
            <div className="h-44 w-full flex items-end justify-between gap-2 relative">
              <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6C4CF5" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#6C4CF5" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <polygon points={`0,${chartHeight} ${points} ${chartWidth},${chartHeight}`} fill="url(#chartGradient)" />
                <polyline fill="none" stroke="#6C4CF5" strokeWidth="3" points={points} />
              </svg>

              {activeGraphData.map((item, idx) => {
                const heightPercent = Math.round((item.revenue / maxRev) * 100);
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full group z-10">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-[10px] font-bold py-1 px-2 rounded-lg border border-purple-500/40 mb-1 shadow-xl pointer-events-none">
                      ₹{item.revenue.toLocaleString()}
                    </div>
                    <div style={{ height: `${Math.max(15, heightPercent)}%` }} className="w-full max-w-[28px] bg-purple-600/30 group-hover:bg-purple-500 rounded-t-lg transition-all border-t-2 border-purple-400"></div>
                    <span className="text-[11px] font-semibold text-slate-400 mt-2">{item.date}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Payments Summary */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white font-syne">India Payments</h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">Active</span>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">GPay / PhonePe / Paytm UPI</p>
                <p className="text-[10px] text-slate-400">ishaan@okicici</p>
              </div>
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">Instant</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">Razorpay & Cashfree</p>
                <p className="text-[10px] text-slate-400">Cards, NetBanking, EMI</p>
              </div>
              <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded-lg">Cards</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white">18% GST Compliance</p>
                <p className="text-[10px] text-slate-400">GSTIN: 27AABCU9603R1ZN</p>
              </div>
              <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-1 rounded-lg">Automatic</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-900/40 to-slate-900 border border-purple-500/30 text-center space-y-2">
            <p className="text-xs font-bold text-purple-200">Ready for Bank Withdrawal</p>
            <p className="text-lg font-black text-white font-syne">₹82,400</p>
            <button 
              onClick={() => onNavigateTab('payments')}
              className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition"
            >
              Transfer to HDFC Account
            </button>
          </div>
        </div>
      </div>

      {/* Top Products & Customer Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white font-syne">Top Products</h3>
            <button onClick={() => onNavigateTab('products')} className="text-xs font-bold text-purple-400">Manage</button>
          </div>
          <div className="space-y-3">
            {products.map((product) => (
              <div key={product.id} className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={product.coverImage} alt={product.title} className="w-12 h-12 rounded-xl object-cover border border-slate-700 flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-white truncate">{product.title}</h4>
                    <p className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                      <span>{product.type}</span> • <span className="text-emerald-400 font-semibold">{product.salesCount} sales</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <p className="text-sm font-bold text-white font-syne">₹{product.revenue.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-purple-300">₹{product.price}</p>
                  </div>
                  <button 
                    onClick={() => onOpenCheckoutForProduct(product)}
                    className="p-2 rounded-xl bg-purple-600/20 text-purple-300 hover:bg-purple-600 hover:text-white transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white font-syne">Recent Customer Orders</h3>
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">UPI Live</span>
          </div>
          <div className="space-y-3">
            {customers.map((c) => (
              <div key={c.id} className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-white truncate">{c.name}</h4>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300">{c.state}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">{c.productTitle}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-2">
                    <span className="text-emerald-400 font-medium">{c.paymentMethod}</span> • <span>{c.timeAgo}</span>
                  </p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-white font-syne">₹{c.amount}</p>
                  <button 
                    onClick={() => onOpenInvoiceModal(c)}
                    className="text-[10px] font-bold text-purple-400 hover:text-purple-300 flex items-center gap-1 mt-1 underline"
                  >
                    <Download className="w-3 h-3" /> GST Invoice
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
