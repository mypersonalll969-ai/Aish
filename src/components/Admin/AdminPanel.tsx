import React, { useState } from 'react';
import { 
  ShieldCheck, 
  IndianRupee, 
  Users, 
  CheckCircle2, 
  AlertCircle, 
  Building2, 
  TrendingUp, 
  Sparkles,
  Search,
  ExternalLink
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const [approvedCreators, setApprovedCreators] = useState<string[]>(['c1', 'c2']);

  const pendingCreators = [
    {
      id: 'c3',
      name: 'Radhika Sen',
      handle: 'radhika.edits',
      platform: 'Instagram (210K)',
      category: 'Video Editing Presets',
      gstin: '27AABCS8819Q1Z1',
      requestedPayoutMethod: 'UPI (radhika@okaxis)'
    },
    {
      id: 'c4',
      name: 'Kabir Tech',
      handle: 'kabirtech',
      platform: 'YouTube (180K)',
      category: 'Coding & AI Courses',
      gstin: '07AABCK1102P1Z5',
      requestedPayoutMethod: 'HDFC Bank IMPS'
    }
  ];

  const handleApprove = (id: string) => {
    setApprovedCreators([...approvedCreators, id]);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
              Admin & Ops
            </span>
            <span className="text-xs text-slate-400">CreatorKart Master Control Panel</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-syne">
            Platform Master Administration
          </h1>
        </div>

        <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/30 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" /> 2.5% Platform Take Rate Active
        </span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <p className="text-xs text-slate-400">Total Platform GMV</p>
          <p className="text-2xl font-bold text-white mt-1 font-syne">₹1.24 Cr</p>
          <p className="text-[10px] text-emerald-400 mt-1">Across 4,200 Indian Creators</p>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <p className="text-xs text-slate-400">Platform Revenue (2.5%)</p>
          <p className="text-2xl font-bold text-purple-300 mt-1 font-syne">₹3.10 Lakhs</p>
          <p className="text-[10px] text-purple-400 mt-1">Net Platform Earnings</p>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800">
          <p className="text-xs text-slate-400">Pending Creator Payouts</p>
          <p className="text-2xl font-bold text-amber-400 mt-1 font-syne">₹18.4 Lakhs</p>
          <p className="text-[10px] text-amber-300 mt-1">Next IMPS Batch at 10 AM</p>
        </div>
      </div>

      {/* Creator Verification & Approvals */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white font-syne flex items-center gap-2">
          <Users className="w-5 h-5 text-purple-400" /> Pending Creator Verification & KYC ({pendingCreators.length})
        </h3>

        <div className="space-y-3">
          {pendingCreators.map((c) => {
            const isApproved = approvedCreators.includes(c.id);

            return (
              <div key={c.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-white">{c.name}</h4>
                    <span className="text-[10px] text-purple-300 font-mono">@{c.handle}</span>
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded">{c.platform}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Category: {c.category} • GSTIN: {c.gstin}</p>
                  <p className="text-[10px] text-slate-500">Payout Destination: {c.requestedPayoutMethod}</p>
                </div>

                <div className="flex items-center gap-2">
                  {isApproved ? (
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1.5 rounded-xl border border-emerald-500/30 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approved & Verified
                    </span>
                  ) : (
                    <button
                      onClick={() => handleApprove(c.id)}
                      className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition shadow-md"
                    >
                      Approve & Grant Verified Badge
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
