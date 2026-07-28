import React, { useState } from 'react';
import { 
  CreditCard, 
  IndianRupee, 
  Building2, 
  ShieldCheck, 
  Download, 
  Send, 
  CheckCircle2, 
  Clock, 
  Percent, 
  ArrowUpRight,
  FileSpreadsheet,
  AlertCircle
} from 'lucide-react';
import { CreatorProfile } from '../../types';

interface PaymentsGSTProps {
  profile: CreatorProfile;
  setProfile: React.Dispatch<React.SetStateAction<CreatorProfile>>;
}

export const PaymentsGST: React.FC<PaymentsGSTProps> = ({ profile, setProfile }) => {
  const [payoutSuccess, setPayoutSuccess] = useState(false);
  const [abandonedRecovered, setAbandonedRecovered] = useState(false);

  const handleWithdrawal = () => {
    setPayoutSuccess(true);
    setTimeout(() => setPayoutSuccess(false), 4000);
  };

  const handleSendCartRecovery = () => {
    setAbandonedRecovered(true);
    setTimeout(() => setAbandonedRecovered(false), 4000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              India Financial Stack
            </span>
            <span className="text-xs text-slate-400">UPI 2.0 • 18% GST • 1% TDS • IMPS Payouts</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-syne">
            Payments, GST & Bank Withdrawals
          </h1>
        </div>

        <button
          onClick={handleWithdrawal}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition"
        >
          <Building2 className="w-4 h-4" /> Withdraw ₹82,400 to Bank
        </button>
      </div>

      {payoutSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>IMPS Withdrawal Initiated! ₹82,400 transferred to HDFC Bank (A/C ending in 4920). Ref: IMPS620268812</span>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Gateways Settings */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800 space-y-5">
          <h3 className="text-lg font-bold text-white font-syne">Connected Gateway Configurations</h3>

          <div className="space-y-4">
            {/* VPA UPI */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center font-bold text-xs">
                    UPI
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Direct Virtual Payment Address (VPA)</h4>
                    <p className="text-[10px] text-slate-400">0% transaction fees via GPay, PhonePe, Paytm</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                  Connected
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={profile.upiId}
                  onChange={(e) => setProfile({ ...profile, upiId: e.target.value })}
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono"
                />
                <button
                  onClick={() => alert("UPI VPA saved!")}
                  className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold"
                >
                  Save VPA
                </button>
              </div>
            </div>

            {/* Razorpay & Cashfree */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-xs">
                  RZP
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Razorpay & Cashfree API Keys</h4>
                  <p className="text-[10px] text-slate-400">Handles International Credit Cards, NetBanking & EMI</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full">
                Auto-Managed
              </span>
            </div>

            {/* GST Details */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs">
                    GST
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">18% GST Invoicing & Compliance</h4>
                    <p className="text-[10px] text-slate-400">Auto-attaches HSN 998314 digital invoices to customer emails</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full">
                  18% Active
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={profile.gstin || ''}
                  onChange={(e) => setProfile({ ...profile, gstin: e.target.value })}
                  placeholder="Enter GSTIN Number"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono uppercase"
                />
                <button
                  onClick={() => alert("GSTIN Updated!")}
                  className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold"
                >
                  Save GSTIN
                </button>
              </div>
            </div>
          </div>

          {/* Abandoned Cart Recovery Engine */}
          <div className="p-5 rounded-2xl bg-purple-950/40 border border-purple-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-purple-200">WhatsApp Abandoned Checkout Recovery</h4>
                <p className="text-[10px] text-slate-400">14 buyers dropped off at UPI step today. Recover up to 40% with automated 10% coupon!</p>
              </div>
              <button
                onClick={handleSendCartRecovery}
                className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md transition"
              >
                Send Recovery Blast
              </button>
            </div>

            {abandonedRecovered && (
              <p className="text-xs text-emerald-400 font-bold animate-in fade-in">
                ✅ WhatsApp recovery coupon "FINISH10" sent to 14 buyers!
              </p>
            )}
          </div>
        </div>

        {/* Bank & Tax Summary */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-5">
          <h3 className="text-lg font-bold text-white font-syne">Tax & Payout Ledger</h3>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <p className="text-xs font-bold text-slate-300">Bank Account Details</p>
            <div className="text-xs text-slate-400 space-y-1 font-mono">
              <p><span className="text-slate-500">Bank:</span> HDFC Bank Ltd</p>
              <p><span className="text-slate-500">IFSC:</span> HDFC0001289</p>
              <p><span className="text-slate-500">Account:</span> **** **** 4920</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <p className="text-xs font-bold text-slate-300">July 2026 Tax Deductions</p>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Gross Sales</span>
                <span className="font-bold text-white">₹4,20,500</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">GST (18% Collected)</span>
                <span className="font-bold text-amber-400">₹64,144</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">1% TDS (Sec 194O)</span>
                <span className="font-bold text-sky-400">₹3,563</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                <span className="font-bold text-white">Net Creator Payout</span>
                <span className="font-bold text-emerald-400 font-syne text-sm">₹3,52,793</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => alert("Downloading GSTR-1 & TDS CSV Report...")}
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-bold border border-slate-800 flex items-center justify-center gap-2"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Export GST & TDS CSV
          </button>
        </div>
      </div>
    </div>
  );
};
