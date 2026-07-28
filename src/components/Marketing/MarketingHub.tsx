import React, { useState } from 'react';
import { 
  Megaphone, 
  Send, 
  Sparkles, 
  Users, 
  Share2, 
  Copy, 
  Check, 
  Plus, 
  Percent, 
  TrendingUp, 
  Globe, 
  MessageCircle, 
  Mail,
  Loader2
} from 'lucide-react';
import { MarketingCampaign, AffiliatePartner } from '../../types';

interface MarketingHubProps {
  campaigns: MarketingCampaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<MarketingCampaign[]>>;
  affiliates: AffiliatePartner[];
  setAffiliates: React.Dispatch<React.SetStateAction<AffiliatePartner[]>>;
}

export const MarketingHub: React.FC<MarketingHubProps> = ({
  campaigns,
  setCampaigns,
  affiliates,
  setAffiliates
}) => {
  const [activeTab, setActiveTab] = useState<'broadcasts' | 'affiliates' | 'pixels'>('broadcasts');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Broadcast campaign form
  const [campTitle, setCampTitle] = useState('');
  const [channel, setChannel] = useState<'WhatsApp' | 'Email'>('WhatsApp');
  const [isAiWriting, setIsAiWriting] = useState(false);
  const [copyText, setCopyText] = useState('');

  // Affiliate creation form
  const [affName, setAffName] = useState('');
  const [affCode, setAffCode] = useState('');
  const [affComm, setAffComm] = useState<number>(20);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(`https://creatorkart.in/ishaanbuilds?aff=${code}`);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleAiWriter = async () => {
    setIsAiWriting(true);
    try {
      const res = await fetch("/api/ai/sales-copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: "Notion OS 2.0 & AI Prompts Bundle",
          offerType: "Diwali Special Flash Sale",
          discountPercent: 30,
          creatorName: "Ishaan Sharma"
        })
      });
      const data = await res.json();
      if (channel === 'WhatsApp' && data.whatsappBroadcast) {
        setCopyText(data.whatsappBroadcast);
      } else if (data.emailBody) {
        setCopyText(data.emailSubject + "\n\n" + data.emailBody);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiWriting(false);
    }
  };

  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!campTitle) return;

    const newCamp: MarketingCampaign = {
      id: `camp_${Date.now()}`,
      title: campTitle,
      channel,
      sentCount: 3200,
      openRate: "92.4%",
      convertedOrders: 114,
      revenueGenerated: 56880,
      status: "Active",
      date: "Just now"
    };

    setCampaigns([newCamp, ...campaigns]);
    setCampTitle('');
    setCopyText('');
  };

  const handleCreateAffiliate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!affName || !affCode) return;

    const newAff: AffiliatePartner = {
      id: `aff_${Date.now()}`,
      name: affName,
      code: affCode.toUpperCase(),
      commissionPercent: affComm,
      totalSales: 0,
      earnedAmount: 0
    };

    setAffiliates([...affiliates, newAff]);
    setAffName('');
    setAffCode('');
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
              Growth Engine
            </span>
            <span className="text-xs text-slate-400">WhatsApp Broadcasts, Affiliates & Meta Pixel</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1 font-syne">
            Creator Marketing & Referral Suite
          </h1>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('broadcasts')}
            className={`px-3.5 py-1.5 rounded-xl transition ${activeTab === 'broadcasts' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
          >
            📢 Broadcasts
          </button>
          <button
            onClick={() => setActiveTab('affiliates')}
            className={`px-3.5 py-1.5 rounded-xl transition ${activeTab === 'affiliates' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
          >
            🤝 Affiliates
          </button>
          <button
            onClick={() => setActiveTab('pixels')}
            className={`px-3.5 py-1.5 rounded-xl transition ${activeTab === 'pixels' ? 'bg-purple-600 text-white' : 'text-slate-400'}`}
          >
            🎯 Pixel & UTM
          </button>
        </div>
      </div>

      {/* Broadcast Tab */}
      {activeTab === 'broadcasts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Create Broadcast Form (5 cols) */}
          <div className="lg:col-span-5 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-syne">Send WhatsApp / Email Broadcast</h3>

            <form onSubmit={handleCreateCampaign} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Campaign Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. July Flash Sale - 30% OFF Notion OS"
                  value={campTitle}
                  onChange={(e) => setCampTitle(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Broadcast Channel</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setChannel('WhatsApp')}
                    className={`py-2 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 ${
                      channel === 'WhatsApp' ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => setChannel('Email')}
                    className={`py-2 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 ${
                      channel === 'Email' ? 'bg-purple-600 text-white border-purple-500' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    <Mail className="w-4 h-4" /> Email
                  </button>
                </div>
              </div>

              {/* AI Writer */}
              <div className="p-3.5 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  <span className="text-xs font-bold text-purple-200">AI Broadcast Copywriter</span>
                </div>
                <button
                  type="button"
                  onClick={handleAiWriter}
                  disabled={isAiWriting}
                  className="px-3 py-1 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition flex items-center gap-1"
                >
                  {isAiWriting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>Generate Copy</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Broadcast Message Content</label>
                <textarea
                  rows={4}
                  value={copyText}
                  onChange={(e) => setCopyText(e.target.value)}
                  placeholder="Hey {name}! Grab 30% OFF Notion OS before tonight..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-purple-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg transition"
              >
                Launch Broadcast Campaign
              </button>
            </form>
          </div>

          {/* Campaign History (7 cols) */}
          <div className="lg:col-span-7 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-syne">Recent Broadcast History</h3>

            <div className="space-y-3">
              {campaigns.map((c) => (
                <div key={c.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      c.channel === 'WhatsApp' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500/20 text-purple-300'
                    }`}>
                      {c.channel}
                    </span>
                    <span className="text-[10px] text-slate-400">{c.date}</span>
                  </div>

                  <h4 className="text-xs font-bold text-white">{c.title}</h4>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-xs">
                    <div>
                      <p className="text-[10px] text-slate-400">Recipients</p>
                      <p className="font-bold text-slate-200">{c.sentCount}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">Open Rate</p>
                      <p className="font-bold text-emerald-400">{c.openRate}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400">Revenue</p>
                      <p className="font-bold text-purple-300">₹{c.revenueGenerated.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Affiliates Tab */}
      {activeTab === 'affiliates' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Create Affiliate Partner */}
          <div className="lg:col-span-5 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-syne">Add Affiliate Partner</h3>

            <form onSubmit={handleCreateAffiliate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Partner Name / Community</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DesignTalks Community"
                  value={affName}
                  onChange={(e) => setAffName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Promo Code</label>
                  <input
                    type="text"
                    required
                    placeholder="DESIGN20"
                    value={affCode}
                    onChange={(e) => setAffCode(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs uppercase font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Commission %</label>
                  <input
                    type="number"
                    value={affComm}
                    onChange={(e) => setAffComm(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg"
              >
                Generate Affiliate Link
              </button>
            </form>
          </div>

          {/* Affiliates List */}
          <div className="lg:col-span-7 p-6 rounded-3xl glass-panel border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white font-syne">Active Affiliates ({affiliates.length})</h3>

            <div className="space-y-3">
              {affiliates.map((a) => (
                <div key={a.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-xs font-bold text-white">{a.name}</h4>
                    <p className="text-[10px] text-purple-300 font-mono mt-0.5">Code: {a.code} ({a.commissionPercent}% Cut)</p>
                  </div>

                  <div className="flex items-center gap-3 text-right">
                    <div>
                      <p className="text-xs font-bold text-emerald-400">{a.totalSales} Sales</p>
                      <p className="text-[10px] text-slate-400">Earned: ₹{a.earnedAmount}</p>
                    </div>
                    <button
                      onClick={() => handleCopy(a.code)}
                      className="p-2 rounded-xl bg-purple-600/20 text-purple-300 hover:bg-purple-600 hover:text-white transition"
                    >
                      {copiedCode === a.code ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Pixels Tab */}
      {activeTab === 'pixels' && (
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 space-y-5">
          <h3 className="text-lg font-bold text-white font-syne">Meta Pixel & Conversion Tracking</h3>
          <p className="text-xs text-slate-300">Track Meta (Facebook) ads & Google Analytics conversions directly on your store checkout.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-purple-300">Meta Pixel ID</label>
              <input
                type="text"
                placeholder="e.g. 1928374650123"
                defaultValue="1928374650123"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono"
              />
              <p className="text-[10px] text-slate-500">Tracks Purchase & InitiateCheckout events.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-purple-300">Google Analytics 4 Measurement ID</label>
              <input
                type="text"
                placeholder="e.g. G-X9Y8Z7W6"
                defaultValue="G-X9Y8Z7W6"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs font-mono"
              />
              <p className="text-[10px] text-slate-500">Tracks UTM traffic sources and conversion funnels.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
