import React from 'react';
import { 
  BarChart3, 
  Globe, 
  Smartphone, 
  Monitor, 
  TrendingUp, 
  Download, 
  MapPin, 
  Share2, 
  Users 
} from 'lucide-react';
import { stateBreakdown } from '../../data/mockData';

export const AnalyticsDeepDive: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
              India Analytics
            </span>
            <span className="text-xs text-slate-400">State Demographics, Devices & Bio Funnels</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-syne">
            Creator Store Analytics
          </h1>
        </div>

        <button
          onClick={() => alert("Exporting Full Analytics CSV Report...")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition"
        >
          <Download className="w-4 h-4 text-purple-400" /> Export CSV Report
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* State-Wise Indian Sales Breakdown */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white font-syne flex items-center gap-2">
              <MapPin className="w-5 h-5 text-purple-400" /> Top Indian States Sales
            </h3>
            <span className="text-xs text-slate-400">July 2026</span>
          </div>

          <div className="space-y-3">
            {stateBreakdown.map((s, idx) => (
              <div key={idx} className="p-3 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-white">{s.state}</span>
                  <span className="text-purple-300 font-syne">₹{s.revenue.toLocaleString('en-IN')}</span>
                </div>

                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${(s.revenue / 245000) * 100}%` }}
                    className="bg-gradient-to-r from-purple-600 to-indigo-500 h-full rounded-full"
                  ></div>
                </div>

                <div className="flex justify-between text-[10px] text-slate-400 pt-0.5">
                  <span>{s.salesCount} Orders</span>
                  <span>{((s.revenue / 947000) * 100).toFixed(1)}% of total</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources & Device Metrics */}
        <div className="space-y-6">
          {/* Traffic Source Funnel */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white font-syne flex items-center gap-2">
              <Share2 className="w-5 h-5 text-sky-400" /> Bio Link Traffic Sources
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Instagram Bio Link</p>
                  <p className="text-[10px] text-slate-400">@ishaanbuilds link in bio</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-400">62.4% (1,310 visits)</p>
                  <p className="text-[10px] text-purple-300">5.2% Conversion</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">YouTube Description</p>
                  <p className="text-[10px] text-slate-400">Video pinned comments</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-indigo-400">24.1% (506 visits)</p>
                  <p className="text-[10px] text-purple-300">4.8% Conversion</p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">Telegram Channel</p>
                  <p className="text-[10px] text-slate-400">t.me/ishaancreators</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sky-400">13.5% (284 visits)</p>
                  <p className="text-[10px] text-purple-300">6.1% Conversion</p>
                </div>
              </div>
            </div>
          </div>

          {/* Device Breakdown */}
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white font-syne">Device Breakdown</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-1">
                <Smartphone className="w-6 h-6 text-purple-400 mx-auto" />
                <p className="text-xl font-bold text-white font-syne">84.2%</p>
                <p className="text-[11px] text-slate-400">Mobile (Android/iOS)</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-1">
                <Monitor className="w-6 h-6 text-indigo-400 mx-auto" />
                <p className="text-xl font-bold text-white font-syne">15.8%</p>
                <p className="text-[11px] text-slate-400">Desktop Web</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
